<?php

namespace App\Services;

use Illuminate\Support\Str;
use App\Models\TokenModel;
use App\Models\GiftModel;
use App\Models\BiodataTes;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;



// File: app/Services/GiftService.php

class GiftService
{
    public function transaksiGift(int $pengirim_id, int $penerima_id, string $message, int $jumlah_token): array
    {
        DB::transaction(function () use ($pengirim_id, $penerima_id, $message, $jumlah_token) {

            $pengirim = User::where('id', $pengirim_id)->lockForUpdate()->first();

            if (!$pengirim || $pengirim->balance < $jumlah_token) {

                $currentBalance = $pengirim ? $pengirim->balance : 0;

                throw ValidationException::withMessages([
                    'jumlah_token' => ["Token Anda tidak cukup. Saldo Anda saat ini: $currentBalance."]
                ]);
            }

            $penerima = User::where('id', $penerima_id)->first();

            if (!$penerima) {
                // Bisa juga menggunakan ValidationException untuk field email_penerima
                throw ValidationException::withMessages([
                    'email_penerima' => ["Penerima tidak ditemukan."]
                ]);
            }
            $tokensToTransfer = TokenModel::where('user_id', $pengirim_id)
                ->where('status', true)
                ->limit($jumlah_token) // Ambil sejumlah yang dikirim
                ->get();

            if ($tokensToTransfer->count() < $jumlah_token) {
                throw ValidationException::withMessages([
                    'jumlah_token' => ["Data token tidak sinkron. Hubungi admin."]
                ]);
            }

            TokenModel::whereIn('id', $tokensToTransfer->pluck('id'))
                ->update(['user_id' => $penerima_id]);

            // Transaksi Berhasil
            $pengirim->decrement('balance', $jumlah_token);
            $penerima->increment('balance', $jumlah_token);


            GiftModel::create([
                'pengirim_id' => $pengirim_id,
                'penerima_id' => $penerima_id,
                'message' => $message,
                'jumlah_token' => $jumlah_token
            ]);
        });

        // Return sukses jika transaksi commit
        return [
            'success' => true,
            'message' => 'Token berhasil dikirim!'
        ];
    }
}
?>