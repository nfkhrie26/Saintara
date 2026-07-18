<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class CheckPaymentStatus
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $user = Auth::user();

        if ($user && $user->status_akun === 'pending_payment') {

            if ($request->routeIs('payment.*') || $request->routeIs('logout')) {
                return $next($request);
            }

            Auth::guard('web')->logout();
            $request->session()->invalidate();
            $request->session()->regenerateToken();

            // 2. Hapus Akun (Opsional: Kalau mau benar-benar dihapus)
            // $user->delete(); // Uncomment ini jika ingin hapus permanen

            // 3. Redirect ke Login dengan Pesan
            return redirect('/login')->withErrors([
                'email' => 'Sesi Anda telah berakhir karena pembayaran belum diselesaikan. Silakan daftar ulang.',
            ]);
        }

        return $next($request);
    }
}