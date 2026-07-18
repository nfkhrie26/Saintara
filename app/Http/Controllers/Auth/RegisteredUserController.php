<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\Rules;
use Inertia\Inertia;
use Inertia\Response;

class RegisteredUserController extends Controller
{
    public function create(): Response
    {
        return Inertia::render('Auth/Register');
    }

    public function store(Request $request): RedirectResponse
    {
        // 1. Validasi
        $rules = [
            'user_type' => ['required', 'string', 'in:personal,admin'],
            'nama_lengkap' => ['required', 'string', 'max:255'],
            'name_panggilan' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:' . User::class],
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
            'kota' => ['required', 'string', 'max:255'],
            'negara' => ['required', 'string', 'max:255'],
            'jenis_kelamin' => ['required', 'string', 'in:Laki-laki,Perempuan'],
            'golongan_darah' => ['nullable', 'string', 'in:A,B,AB,O'],
        ];

        if ($request->user_type === 'personal') {
            $rules['tanggal_lahir'] = ['required', 'date'];
        } elseif ($request->user_type === 'admin') {
            $rules['nama_instansi'] = ['required', 'string', 'max:255'];
            $rules['jumlah_anggota'] = ['required', 'string', 'max:255'];
            $rules['paket_layanan'] = ['nullable', 'array'];
            $rules['paket_layanan.*'] = ['string'];
            $rules['tanggal_pelatihan'] = ['nullable', 'date'];
            $rules['catatan_tambahan'] = ['nullable', 'string'];
        }

        $validatedData = $request->validate($rules);

        try {
            $user = DB::transaction(function () use ($request, $validatedData) {

                $role = ($request->user_type === 'admin') ? 'admin' : 'personal';
                $statusAwal = 'pending_payment';


                $user = User::create([
                    'email' => $validatedData['email'],
                    'password' => Hash::make($validatedData['password']),
                    'nama_lengkap' => $validatedData['nama_lengkap'],
                    'name_panggilan' => $validatedData['name_panggilan'],
                    'kota' => $validatedData['kota'],
                    'negara' => $validatedData['negara'],
                    'jenis_kelamin' => $validatedData['jenis_kelamin'],
                    'golongan_darah' => $validatedData['golongan_darah'] ?? null,
                    'role' => $role,
                    'status_akun' => $statusAwal,

                ]);

                // Buat Profil Personal
                if ($role === 'personal') {
                    $user->personalUser()->create([
                        'tanggal_lahir' => $validatedData['tanggal_lahir'],
                    ]);
                }
                // Buat Profil Admin
                elseif ($role === 'admin') {
                    $user->adminUser()->create([
                        'nama_instansi' => $validatedData['nama_instansi'],
                        'jumlah_anggota' => $validatedData['jumlah_anggota'],
                        'paket_layanan' => $request->paket_layanan ?? [],
                        'tanggal_pelatihan' => $request->tanggal_pelatihan ?? null,
                        'catatan_tambahan' => $request->catatan_tambahan ?? null,
                    ]);

                    if (method_exists($user, 'tokenBalance')) {
                        $user->tokenBalance()->create(['balance' => 0]);
                    }
                }

                return $user;
            });
            $role = $user->role;

            event(new Registered($user));

            Auth::login($user);
            return redirect()->route('payment.demo', ['role' => $role])
            ->with('status', 'Registrasi berhasil! Silakan selesaikan pembayaran agar akun aktif.');
            

        } catch (\Exception $e) {
            Log::error('KESALAHAN REGISTRASI: ' . $e->getMessage());

            return redirect()->back()->withInput()->withErrors([
                'email' => 'Gagal Mendaftar: ' . $e->getMessage()
            ]);
        }
    }
}