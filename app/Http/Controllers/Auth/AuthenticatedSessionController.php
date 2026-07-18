<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use App\Models\User;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class AuthenticatedSessionController extends Controller
{
    /**
     * Display the login view.
     */
    public function create(): Response
    {
        return Inertia::render('Auth/Login', [
            'canResetPassword' => Route::has('password.request'),
            'status' => session('status'),
        ]);
    }

    /**
     * Handle an incoming authentication request.
     */
    public function store(LoginRequest $request): RedirectResponse
    {
        $user = User::where('email', $request->email)->first();

        // Jika user ditemukan DAN statusnya masih 'pending_payment'
        if ($user && $user->status_akun === 'pending_payment') {

            // LOGIKA MENGHAPUS AKUN
            // Karena user ini belum menyelesaikan pembayaran saat registrasi sebelumnya,
            // kita anggap pendaftaran itu batal/kadaluarsa.
            // Pastikan tabel-tabel berelasi (personal_users, dll) sudah 'onDelete cascade' di migration.
            $user->delete();

            // Lempar Error ke Halaman Login agar user tahu apa yang terjadi
            throw ValidationException::withMessages([
                'email' => 'Akun ini belum menyelesaikan pembayaran saat registrasi sebelumnya dan telah dihapus. Silakan daftar ulang untuk membeli token.',
            ]);
        }

        // 2. Jika Status Aman (Active), Lanjut Login Bawaan Laravel
        $request->authenticate();

        $request->session()->regenerate();

        return redirect()->intended(route('dashboard', absolute: false));
    }

    /**
     * Destroy an authenticated session.
     */
    public function destroy(Request $request): RedirectResponse
    {
        Auth::guard('web')->logout();

        $request->session()->invalidate();

        $request->session()->regenerateToken();

        return redirect('/');
    }
}
