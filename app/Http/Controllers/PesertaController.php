<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\AdminUser;
use App\Models\BiodataTes;
use App\Models\DataTesInstansi;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class PesertaController extends Controller
{
    /**
     * Menampilkan daftar semua peserta dengan pagination.
     */
    public function hasil(Request $request)
    {

        $user = Auth::user();

        $search = $request->input('search');
        $field = $request->input('field');
        $direction = $request->input('direction');

        if (empty($field)) {
            $field = 'created_at';
        }
        if (empty($direction)) {
            $direction = 'desc';
        }

        $allowedFields = ['nama_lengkap', 'nama_panggilan', 'kota', 'tanggal_lahir', 'created_at'];
        if (!in_array($field, $allowedFields)) {
            $field = 'created_at';
        }

        // 2. (Kondisional Role)
        $query = BiodataTes::query();

        if ($user->role === 'super_admin') {
        } else {
            $query->where('user_id', $user->id);
        }

        // 3. Logic Searching 
        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('nama_lengkap', 'ILIKE', "%{$search}%")
                    ->orWhere('nama_panggilan', 'ILIKE', "%{$search}%")
                    ->orWhere('kota', 'ILIKE', "%{$search}%")
                    ->orWhere('no_telepon', 'ILIKE', "%{$search}%");
            });
        }

        // 4. Logic Sorting 
        $query->orderBy($field, $direction);

        // 5. Eksekusi & Return
        $users = $query->paginate(10)
            ->withQueryString()
            ->through(fn($item) => [
                'id' => $item->id,
                'nama_lengkap' => $item->nama_lengkap,
                'nama_panggilan' => $item->nama_panggilan,
                'negara' => $item->negara,
                'kota' => $item->kota,
                'no_telepon' => $item->no_telepon,
                'jenis_kelamin' => $item->jenis_kelamin,
                'tanggal_lahir' => $item->tanggal_lahir,
                'golongan_darah' => $item->golongan_darah,
                'created_at' => $item->created_at->format('d M Y'),
            ]);

        $nama_instansi = null;

        if ($user->role === 'super_admin') {
            $nama_instansi = 'Super Admin';
        } else {
            $nama_instansi = AdminUser::where('user_id', $user->id)->value('nama_instansi');
        }

        return Inertia::render('Peserta/Hasil', [
            'users' => $users,
            'nama_instansi' => $nama_instansi,
            'filters' => [
                'search' => $search,
                'field' => $field,
                'direction' => $direction,
            ],
        ]);
    }
    public function peserta(Request $request): Response
    {
        // 1. Ambil parameter dari Frontend
        $search = $request->input('search');
        $field = $request->input('field');
        $direction = $request->input('direction');

        // Default Value jika kosong
        if (empty($field)) {
            $field = 'created_at';
        }
        if (empty($direction)) {
            $direction = 'desc';
        }

        // Whitelist kolom yang boleh disortir
        $allowedFields = ['nama_lengkap', 'nama_panggilan', 'kota', 'tanggal_lahir', 'created_at'];
        if (!in_array($field, $allowedFields)) {
            $field = 'created_at';
        }

        // 2. Mulai Query (Filter berdasarkan user yang login/instansi)
        $instansi = AdminUser::where("user_id", Auth::id())->value("id");
        $nama_instansi = AdminUser::where("user_id", Auth::id())->value("nama_instansi");
        $query = DataTesInstansi::query()
            ->where('admin_id', $instansi);

        // 3. Logic Searching
        if ($search) {
            $query->where(function ($q) use ($search) {
                // Gunakan ILIKE untuk PostgreSQL (Case insensitive)
                $q->where('nama_instansi', 'ILIKE', "%{$search}%")
                    ->orWhere('jumlah_peserta', 'ILIKE', "%{$search}%")
                    ->orWhere('email', 'ILIKE', "%{$search}%")
                    ->orWhere('alamat', 'ILIKE', "%{$search}%");
            });
        }

        // 4. Logic Sorting
        // Karena kolom-kolom ini ada langsung di tabel BiodataTes, tidak perlu Join seperti di method hasil()
        $query->orderBy($field, $direction);

        // 5. Eksekusi & Return
        $users = $query->paginate(10)
            ->withQueryString()
            ->through(fn($item) => [
                'nama_instansi' => $nama_instansi,
                'jumlah_peserta' => $item->jumlah_peserta,
                'email' => $item->email,
                'alamat' => $item->alamat,
                'created_at' => $item->created_at->format('d M Y'),
            ]);

        

        return Inertia::render('Peserta/Peserta', [
            'users' => $users,
            'nama_instansi' => $nama_instansi,
            'filters' => [
                'search' => $search,
                'field' => $field,
                'direction' => $direction,
            ],
        ]);
    }
}