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

class PaymentController extends Controller
{
    protected $xendit;

    protected $tokenPrice = 350000;
    protected $adminPrice = 1500000;

    public function __construct(XenditService $xendit)
    {
        $this->xendit = $xendit;
    }

    public function demo($role)
    {
        if ($role === 'admin') {
            return Inertia::render('Payment/Demo', [
                'tokenPrice' => $this->adminPrice,
                'role' => $role,
                'register' => true
            ]);
        } else {
            return Inertia::render('Payment/Demo', [
                'tokenPrice' => $this->tokenPrice,
                'role' => $role,
                'register' => true
            ]);
        }
    }

    // --- 1. PROSES PEMBUATAN INVOICE ---
    public function create(Request $request)
    {
        // $role = auth()->user()->role;

        $validated = $request->validate([
            'quantity' => 'required|integer|min:1',
            'method' => 'nullable|string',
            'role' => 'required|string|in:personal,admin',
        ]);

        $role = $validated['role'];

        $quantity = $validated['quantity'];

        if ($role === 'admin') {
            $totalAmount = $this->adminPrice;
        } else {
            $totalAmount = $quantity * $this->tokenPrice;
        }


        if ($role === 'admin') {
            $externalId = 'ADM-' . time() . '-' . Str::random(5);
        } else {
            $externalId = 'TRX-' . time() . '-' . Str::random(5);
        }

        $user = Auth::user();

        $transaksi = Transaksi::create([
            'user_id' => $user ? $user->id : 1,
            'kode_pesanan_pg' => $externalId,
            'deskripsi_layanan' => "Pembelian {$quantity} Token Tes",
            'metode_pembayaran' => 'pending',
            'jumlah_bruto' => $totalAmount,
            'biaya_admin' => 0,
            'jumlah_bersih' => $totalAmount,
            'status_transaksi' => 'pending',
            'nama_vendor' => 'Xendit',
        ]);

        $payerEmail = $user ? $user->email : 'customer@demo.com';
        $description = "Order {$externalId} - {$quantity} Token";

        // Panggil Service Xendit untuk buat Invoice
        $invoice = $this->xendit->createInvoice(
            $externalId,
            $totalAmount,
            $payerEmail,
            $description
        );

        // Cek Error dari Xendit
        if (isset($invoice['error'])) {
            $transaksi->update(['status_transaksi' => 'failed', 'respons_pg_mentah' => $invoice]);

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

        if ($status === 'PAID') {
            if ($transaksi->status_transaksi !== 'success') {
                $transaksi->update([
                    'status_transaksi' => 'success',
                    'waktu_dibayar' => now(),
                    'respons_pg_mentah' => $data
                ]);
                $user = User::find($transaksi->user_id);
                if ($user) {
                    $user->status_akun = 'active';
                    $user->save();
                    Log::info("User ID {$user->id} status diaktifkan via Webhook Payment.");
                }

                $amountPaid = (int) $transaksi->jumlah_bersih;
                $adminPrice = (int) $this->adminPrice;
                if ($amountPaid === $adminPrice) {
                    Log::info("Berhasil membuat akun admin");

                } else {
                    try {
                        $qtyToken = intval($transaksi->jumlah_bruto / $this->tokenPrice);

                        $tokenService = new TokenService($transaksi->user_id);
                        for ($i = 0; $i < $qtyToken; $i++) {
                            // Parameter ke-2 'false' artinya: JANGAN update saldo user dulu per token
                            $tokenService->createToken($transaksi->kode_pesanan_pg, false);
                        }
                        Transaksi::where('user_id', $transaksi->user_id)->update(['metode_pembayaran'=>$data['payment_method']]);

                        // UPDATE BALANCE SEKALI SAJA DI AKHIR (Efisien)
                        $tokenService->recalculateBalance();

                        Log::info("Sukses generate token & update balance.");


                    } catch (\Exception $e) {
                        Log::error("Gagal auto-generate token: " . $e->getMessage());
                    }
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