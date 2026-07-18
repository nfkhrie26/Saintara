<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Carbon\Carbon;
use Inertia\Inertia;
use App\Models\AdminUser;
use App\Models\User;
use App\Models\BiodataTes;
use App\Models\Agenda;
use App\Models\Transaksi;

class DashboardController extends Controller
{
    public function index()
    {
        $user = Auth::user();

        // Inisialisasi data dashboard default (kosong)
        $dashboardData = [];

        // Pastikan role ada (jika null, anggap personal atau guest)
        $role = $user->role ?? 'personal';

        if ($role === 'super_admin') {
            // Data untuk Super Admin
            // 1. Statistik User
            $totalPersonal = User::where('role', 'personal')->count();
            $totalInstansi = User::where('role', 'admin')->count();
            $totalAgenda = Agenda::count();

            $transaksiTahunan = Transaksi::query()
                ->where('status_transaksi', 'success')
                ->whereYear('waktu_dibayar', date('Y'))
                ->get()
                ->groupBy(function ($item) {
                    return (int) Carbon::parse($item->waktu_dibayar)->format('n');
                });

            $chartPenjualan = [];
            for ($bulan = 1; $bulan <= 12; $bulan++) {
                $totalBulan = 0;
                if (isset($transaksiTahunan[$bulan])) {
                    $totalBulan = $transaksiTahunan[$bulan]->sum('jumlah_bersih');
                }

                $chartPenjualan[] = $totalBulan;
            }
            $totalLaki = User::where('jenis_kelamin', 'Laki-laki')->count();
            $totalPerempuan = User::where('jenis_kelamin', 'Perempuan')->count();
            $dashboardData = [
                'total_personal' => $totalPersonal,
                'total_admin' => $totalInstansi,
                'total_agenda' => $totalAgenda,
                'total_laki' => $totalLaki,
                'total_perempuan' => $totalPerempuan,
                'penjualan' => $chartPenjualan,
            ];
        } elseif ($role === 'admin') {
            // Data untuk Admin Instansi
            $instansi = Auth::id();
            $query = BiodataTes::query()
                ->where('user_id', $instansi);

            $recentParticipants = $query
                ->latest() // Urutkan dari yang paling baru dibuat
                ->take(5)  // Batasi 5 data saja
                ->get()
                ->map(function ($biodata) {
                    return [
                        'id' => $biodata->id,
                        'nama' => $biodata->nama_lengkap,
                        'email' => $biodata->user->email ?? 'Email tidak ditemukan',
                        'tanggal_tes' => $biodata->created_at->format('d M Y'),
                    ];
                });
            $biodataTesCount = BiodataTes::where('user_id', Auth::id())->count();
            $dataUser = AdminUser::where('user_id', $user->id)->first();
            $dashboardData = [
                'nama_instansi' => $dataUser->nama_instansi ?? 'Instansi Anda',
                'jumlah_anggota' => $dataUser->jumlah_anggota ?? '0',
                'email_admin' => $user->email ?? 'Tidak ada email',
                'sisa_token' => $user->balance ?? 0,
                'created_at' => $dataUser->created_at ? Carbon::parse($dataUser->created_at)->format('d M Y') : 'Tanggal tidak tersedia',
                'recent_participants' => $recentParticipants,
                'biodata_tes_count' => $biodataTesCount,
            ];


        } elseif ($role === 'personal') {
            $balance = $user->balance ?? 0;

            $dashboardData = [
                'has_active_token' => $balance > 0,
            ];
        }
        $balance = $user->balance ?? 0;


        return Inertia::render('Dashboard', [
            // Kirim role dengan aman
            'userRole' => $role,
            'register' => false,
            'dashboardData' => $dashboardData,
            // Kirim dashboardData (dijamin tidak undefined sekarang)
            'saldoToken' => $balance,

            // Debugging (Opsional, bisa dihapus nanti)
            'debug' => [
                'id' => $user->id,
                'role' => $role
            ]
        ]);
    }
}