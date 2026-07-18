<?php

namespace App\Http\Controllers;

use App\Services\XenditService;
use App\Services\TokenService; // Pastikan Service Token diimport
use App\Models\Transaksi;
use App\Models\User; // Import Model User untuk update status akun
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class TokenController extends Controller
{
    protected $xendit;

    // Setting Harga Token: Rp 350.000 per biji
    protected $tokenPrice = 350000;

    public function __construct(XenditService $xendit)
    {
        $this->xendit = $xendit;
    }

    // Menampilkan Halaman Demo Pembayaran
    public function demo()
    {
        return Inertia::render('Payment/Demo', [
            'tokenPrice' => $this->tokenPrice,
            'register' => false,
            'role' => 'personal'
        ]);
    }

    // --- 1. PROSES PEMBUATAN INVOICE ---
    public function create(Request $request)
    {
        // Validasi Input: User hanya kirim jumlah (quantity) dan metode bayar (untuk catatan)
        $validated = $request->validate([
            'quantity' => 'required|integer|min:1',
            'method' => 'nullable|string', // Optional, hanya untuk catatan di DB
        ]);

        $quantity = $validated['quantity'];

        // Hitung Total Bayar di Backend (Anti-Cheat)
        $totalAmount = $quantity * $this->tokenPrice;

        // Generate Order ID Unik
        $externalId = 'TRX-' . time() . '-' . Str::random(5);

        // Ambil User yang sedang login (Sesi Sementara dari Register)
        $user = Auth::user();

        // Simpan Transaksi ke Database (Status: Pending)
        $transaksi = Transaksi::create([
            'user_id' => $user ? $user->id : 1, // Fallback ID 1 jika testing tanpa login
            'kode_pesanan_pg' => $externalId,
            'deskripsi_layanan' => "Pembelian {$quantity} Token Tes",
            'metode_pembayaran' => "pending",
            'jumlah_bruto' => $totalAmount,
            'biaya_admin' => 0,
            'jumlah_bersih' => $totalAmount,
            'status_transaksi' => 'pending',
            'nama_vendor' => 'Xendit',
        ]);

        $payerEmail = $user ? $user->email : 'customer@demo.com';
        $description = "Order {$externalId} - {$quantity} Token";

        // Panggil Service Xendit untuk buat Invoice
        // Perhatikan: Kita tidak lagi mengirim parameter method ke XenditService
        // agar user bebas memilih metode pembayaran di halaman Xendit.
        $invoice = $this->xendit->createInvoice(
            $externalId,
            $totalAmount,
            $payerEmail,
            $description
        );

        // Cek Error dari Xendit
        if (isset($invoice['error'])) {
            $transaksi->update(['status_transaksi' => 'failed', 'respons_pg_mentah' => $invoice]);

            // Return JSON Error jika request dari API/Axios
            if ($request->wantsJson()) {
                return response()->json(['message' => 'Xendit Error: ' . $invoice['message']], 422);
            }
            return back()->withErrors(['xendit' => $invoice['message']]);
        }

        $paymentUrl = $invoice['invoice_url'] ?? $invoice['invoiceUrl'] ?? null;
        $invoiceId = $invoice['id'] ?? null;

        if (!$paymentUrl) {
            if ($request->wantsJson()) {
                return response()->json(['message' => 'Gagal mendapatkan link pembayaran.'], 422);
            }
            return back()->withErrors(['xendit' => 'Link pembayaran gagal diambil.']);
        }

        $expiryDate = $invoice['expiry_date'] ?? $invoice['expiryDate'] ?? null;
        $waktuKadaluarsa = null;

        if ($expiryDate instanceof \DateTimeInterface) {
            $waktuKadaluarsa = $expiryDate->format('Y-m-d H:i:s');
        } elseif (is_string($expiryDate)) {
            $waktuKadaluarsa = date('Y-m-d H:i:s', strtotime($expiryDate));
        }

        $transaksi->update([
            'id_transaksi_pg' => $invoiceId,
            'respons_pg_mentah' => $invoice,
            'waktu_kadaluarsa' => $waktuKadaluarsa,
        ]);

        // Return JSON agar Frontend bisa handle buka Tab Baru & Polling
        if ($request->wantsJson()) {
            return response()->json([
                'url' => $paymentUrl,
                'external_id' => $externalId
            ]);
        }

        // Fallback Redirect biasa
        return Inertia::location($paymentUrl);
    }

    // --- 2. ENDPOINT POLLING (DIPANGGIL FRONTEND TIAP 3 DETIK) ---
    public function checkStatus($externalId)
    {
        $transaksi = Transaksi::where('kode_pesanan_pg', $externalId)->latest()->first();

        if (!$transaksi) {
            return response()->json(['status' => 'not_found'], 404);
        }

        return response()->json([
            'status' => $transaksi->status_transaksi, // return: pending, success, failed
        ]);
    }

    // --- 3. WEBHOOK (TRIGGER OTOMATIS DARI XENDIT) ---
    public function webhook(Request $request)
    {
        Log::info('Webhook Xendit Masuk:', $request->all());

        // Validasi Token Keamanan Xendit
        $xenditToken = env('XENDIT_CALLBACK_TOKEN');
        $reqToken = $request->header('x-callback-token');
        if ($xenditToken && $reqToken !== $xenditToken)
            return response()->json(['message' => 'Invalid Token'], 403);

        $data = $request->all();
        $externalId = $data['external_id'] ?? null;
        $status = $data['status'] ?? null;

        $transaksi = Transaksi::where('kode_pesanan_pg', $externalId)->latest()->first();
        if (!$transaksi)
            return response()->json(['message' => 'Transaction not found'], 404);

        // LOGIKA UTAMA SAAT DIBAYAR (PAID)
        if ($status === 'PAID') {

            // Cek agar tidak double process (Idempotency)
            if ($transaksi->status_transaksi !== 'success') {

                // A. Update Status Transaksi
                $transaksi->update([
                    'status_transaksi' => 'success',
                    'waktu_dibayar' => now(),
                    'respons_pg_mentah' => $data
                ]);

                try {
                    // Rumus: Total Bayar / Harga Satuan (350.000)
                    // Gunakan floor/intval agar bulat
                    $qtyToken = intval($transaksi->jumlah_bruto / $this->tokenPrice);

                    $tokenService = new TokenService($transaksi->user_id);

                    // Loop buat token sesuai qty transaksi
                    for ($i = 0; $i < $qtyToken; $i++) {
                        $tokenService->createToken($transaksi->kode_pesanan_pg);
                    }
                    Transaksi::where('user_id', $transaksi->user_id)->update(['metode_pembayaran'=>$data['payment_method']]);

                    Log::info("Auto-Generate {$qtyToken} Token Berhasil untuk User ID: {$transaksi->user_id}");

                } catch (\Exception $e) {
                    Log::error("Gagal auto-generate token: " . $e->getMessage());
                }
            }
        }
        // Handle Status Lainnya
        elseif ($status === 'EXPIRED') {
            $transaksi->update(['status_transaksi' => 'expired']);
        } elseif ($status === 'FAILED') {
            $transaksi->update(['status_transaksi' => 'failed']);
        }

        return response()->json(['message' => 'Webhook received']);
    }

}
