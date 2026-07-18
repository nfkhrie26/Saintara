<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use App\Models\TokenModel;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;

class UserController extends Controller
{
    /**
     * Menampilkan daftar Personal atau Admin User (READ)
     */
    public function index(Request $request): Response
    {
        $type = $request->query('type', 'personal');

        // 1. Mulai Query
        $query = User::query();
        $countPersonal = User::where('role', 'personal')->count();
        $countAdmin = User::where('role', 'admin')->count();

        // 2. Filter Berdasarkan Tipe (Admin/Personal) DULU
        if ($type === 'admin') {
            $query->whereHas('adminUser')->with('adminUser');
        } else {
            $query->whereHas('personalUser')->with('personalUser');
        }

        // 3. Logika Search (Digabung ke query yang sama)
        $search = $request->input('search');
        if ($search) {
            // Gunakan LOWER agar support MySQL & Postgres dan tidak case-sensitive
            $lowerSearch = strtolower($search);
            $query->where(function ($q) use ($lowerSearch) {
                $q->where(User::raw('LOWER(name_panggilan)'), 'LIKE', "%{$lowerSearch}%")
                    ->orWhere(User::raw('LOWER(nama_lengkap)'), 'LIKE', "%{$lowerSearch}%")
                    ->orWhere(User::raw('LOWER(email)'), 'LIKE', "%{$lowerSearch}%");
            });
        }

        // 4. Logika Sorting
        $field = $request->input('field');
        $direction = $request->input('direction');

        // Default sorting
        if (empty($field))
            $field = 'created_at';
        if (empty($direction))
            $direction = 'desc';

        // Whitelist kolom agar aman
        $allowedFields = ['nama_lengkap', 'name_panggilan', 'created_at', 'email'];
        if (!in_array($field, $allowedFields))
            $field = 'created_at';
        if (!in_array($direction, ['asc', 'desc']))
            $direction = 'desc';

        $query->orderBy($field, $direction);

        // 5. Eksekusi Pagination
        $users = $query->paginate(10)->withQueryString();

        return Inertia::render('Users/Index', [
            'users' => $users,
            'userType' => $type,
            'countPersonal' => $countPersonal,
            'countAdmin' => $countAdmin,
            'filters' => [
                'search' => $search ?? '',
                'field' => $field,
                'direction' => $direction
            ],
        ]);
    }

    /**
     * Menyimpan Personal User baru (CREATE)
     */
    public function store(Request $request): RedirectResponse
    {
        // ... (method 'store' Anda tidak saya ubah) ...
        // Validasi data (dari CreateUserForm.jsx)
        $validatedData = $request->validate([
            'nama_lengkap' => ['required', 'string', 'max:255'],
            'name_panggilan' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:' . User::class],
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
            'kota' => ['required', 'string', 'max:255'],
            'balance' => ['nullable', 'numeric'],
            'negara' => ['required', 'string', 'max:255'],
            'golongan_darah' => ['nullable', 'string', 'in:A,B,AB,O'],
            'jenis_kelamin' => ['required', 'string', 'in:Laki-laki,Perempuan'],
            'tanggal_lahir' => ['required', 'date'],
            'status_akun' => 'active'
        ]);

        try {
            DB::transaction(function () use ($validatedData) {

                // Buat User utama
                $user = User::create([
                    'nama_lengkap' => $validatedData['nama_lengkap'],
                    'name_panggilan' => $validatedData['name_panggilan'],
                    'email' => $validatedData['email'],
                    'password' => Hash::make($validatedData['password']),
                    'kota' => $validatedData['kota'],
                    'negara' => $validatedData['negara'],
                    'jenis_kelamin' => $validatedData['jenis_kelamin'],
                    'balance' => $validatedData['balance'] ?? 0,
                ]);

                // Buat Profil Personal
                $user->personalUser()->create([
                    'tanggal_lahir' => $validatedData['tanggal_lahir'],
                    'golongan_darah' => $validatedData['golongan_darah'],
                    // 'produk_tertinggi' akan otomatis default ke 0
                ]);
            });
        } catch (\Exception $e) {
            // Jika GAGAL, catat dan kembali dengan error
            Log::error('GAGAL CREATE USER: ' . $e->getMessage());
            return redirect()->back()->withInput()->withErrors([
                'db' => 'Gagal menyimpan data: ' . $e->getMessage()
            ]);
        }

        // Jika berhasil
        return redirect()->back()->with('status', 'User baru berhasil ditambahkan.');
    }

    public function storeAdmin(Request $request): RedirectResponse
    {
        // Validasi data (Mirip 'store', tapi beda di profil)
        $validatedData = $request->validate([
            'nama_lengkap' => ['required', 'string', 'max:255'],
            'name_panggilan' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:' . User::class],
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
            'kota' => ['required', 'string', 'max:255'],
            'negara' => ['required', 'string', 'max:255'],
            'jenis_kelamin' => ['required', 'string', 'in:Laki-laki,Perempuan'],
            'role' => 'admin',
            'nama_instansi' => ['required', 'string', 'max:255'],
            'jumlah_anggota' => ['required', 'string', 'max:255'],
            'paket_layanan' => ['nullable', 'array'],
            'paket_layanan.*' => ['nullable', 'string', 'max:100'],
            'tanggal_pelatihan' => ['nullable', 'date'],
            'catatan_tambahan' => ['nullable', 'string'],
            'status_akun' => 'active'
        ]);

        try {
            DB::transaction(function () use ($validatedData) {

                // Buat User utama
                $user = User::create([
                    'email' => $validatedData['email'],
                    'password' => Hash::make($validatedData['password']),
                    'nama_lengkap' => $validatedData['nama_lengkap'],
                    'name_panggilan' => $validatedData['name_panggilan'],
                    'kota' => $validatedData['kota'],
                    'negara' => $validatedData['negara'],
                    'jenis_kelamin' => $validatedData['jenis_kelamin'],
                    'role' => 'admin',
                ]);

                // Buat Profil Admin
                $user->adminUser()->create([
                    'nama_instansi' => $validatedData['nama_instansi'],
                    'jumlah_anggota' => $validatedData['jumlah_anggota'],
                    // --- DATA BARU DISIMPAN DI SINI ---
                    'paket_layanan' => $validatedData['paket_layanan'],
                    'tanggal_pelatihan' => $validatedData['tanggal_pelatihan'],
                    'catatan_tambahan' => $validatedData['catatan_tambahan'],
                ]);
            });
        } catch (\Exception $e) {
            Log::error('GAGAL CREATE ADMIN USER: ' . $e->getMessage());
            return redirect()->back()->withInput()->withErrors([
                'db' => 'Gagal menyimpan data: ' . $e->getMessage()
            ]);
        }
        return redirect()->back()->with('status', 'Admin user baru berhasil ditambahkan.');
    }


    /**
     * Menyimpan perubahan data user (UPDATE)
     */
    public function update(Request $request, User $user): RedirectResponse
    {
        // 1. Validasi data umum (Tabel Users)
        $validatedData = $request->validate([
            'nama_lengkap' => ['required', 'string', 'max:255'],
            'name_panggilan' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', Rule::unique('users')->ignore($user->id)],
            'kota' => ['required', 'string', 'max:255'],
            'negara' => ['required', 'string', 'max:255'],
            'jenis_kelamin' => ['required', 'string', 'in:Laki-laki,Perempuan'],
            'golongan_darah' => ['nullable', 'string', 'in:A,B,AB,O'],
            'tanggal_lahir' => ['nullable', 'date'],
            'nama_instansi' => ['nullable', 'string', 'max:255'],
            'jumlah_anggota' => ['nullable', 'string', 'max:255'],
            'paket_layanan' => ['nullable', 'array'],
            'paket_layanan.*' => ['nullable', 'string', 'max:100'],
            'tanggal_pelatihan' => ['nullable', 'date'],
            'catatan_tambahan' => ['nullable', 'string'],
        ]);

        try {
            DB::transaction(function () use ($validatedData, $user) {
                $user->update([
                    'nama_lengkap' => $validatedData['nama_lengkap'],
                    'name_panggilan' => $validatedData['name_panggilan'],
                    'email' => $validatedData['email'],
                    'kota' => $validatedData['kota'],
                    'negara' => $validatedData['negara'],
                    'jenis_kelamin' => $validatedData['jenis_kelamin'],
                ]);
                if ($user->personalUser) {
                    $user->personalUser()->update([
                        'tanggal_lahir' => $validatedData['tanggal_lahir'],
                        'golongan_darah' => $validatedData['golongan_darah'],
                    ]);
                } elseif ($user->adminUser) {
                    $user->adminUser()->update([
                        'nama_instansi' => $validatedData['nama_instansi'],
                        'jumlah_anggota' => $validatedData['jumlah_anggota'],
                        'paket_layanan' => $validatedData['paket_layanan'],
                        'tanggal_pelatihan' => $validatedData['tanggal_pelatihan'],
                        'catatan_tambahan' => $validatedData['catatan_tambahan'],
                    ]);
                }
            });
        } catch (\Exception $e) {
            Log::error('GAGAL UPDATE USER: ' . $e->getMessage());
            return redirect()->back()->withErrors(['db' => 'Gagal menyimpan data: ' . $e->getMessage()]);
        }
        return redirect()->back()->with('status', 'Data user berhasil diperbarui.');
    }

    public function destroy(User $user): RedirectResponse
    {
        try {
            // Karena kita setup 'onDelete('cascade')' di migrasi
            // Menghapus user akan otomatis menghapus profilnya.
            $user->delete();
        } catch (\Exception $e) {
            Log::error('GAGAL DELETE USER: ' . $e->getMessage());
            return redirect()->back()->withErrors(['db' => 'Gagal menghapus data: ' . $e->getMessage()]);
        }

        return redirect()->back()->with('status', 'User berhasil dihapus.');
    }
}