<?php

namespace App\Http\Controllers;

use App\Models\Transaksi;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class KeuanganController extends Controller
{
    /**
     * Menampilkan halaman Keuangan dan mengambil data transaksi dari database lokal.
     */
    public function index(Request $request): Response
    {
        // --- 1. MENGHITUNG METRIK ---

        // Menggunakan kolom jumlah_bersih
        $totalRevenue = Transaksi::where('status_transaksi', 'success')->sum('jumlah_bersih');

        // Menggunakan kolom status_transaksi
        $pendingCount = Transaksi::where('status_transaksi', 'pending')->count();

        // --- 2. MENGAMBIL DATA TRANSAKSI UNTUK TABEL ---

        // Mengganti 'description' menjadi 'deskripsi_layanan'
        $transaksi = Transaksi::select('id', 'kode_pesanan_pg', 'created_at', 'deskripsi_layanan', 'jumlah_bruto', 'jumlah_bersih', 'status_transaksi', 'metode_pembayaran')
            ->orderBy('created_at', 'desc')
            ->paginate(10)
            ->withQueryString()
            ->through(fn($transaksi) => [
                'id' => $transaksi->id,
                'date' => $transaksi->created_at->format('Y-m-d'),
                'description' => $transaksi->deskripsi_layanan ?? 'Pembayaran Layanan',
                'method' => $transaksi->metode_pembayaran ?? 'VA/Card',
                'amount' => (float) $transaksi->jumlah_bruto,
                'net_amount' => (float) $transaksi->jumlah_bersih,
                'status' => $transaksi->status_transaksi,
            ]);

        // Merender halaman Inertia 'Keuangan/Index'
        return Inertia::render('Keuangan/Index', [
            'transactions' => $transaksi,
            'totalRevenue' => (float) $totalRevenue,
            'pendingCount' => (int) $pendingCount,
        ]);
    }
}