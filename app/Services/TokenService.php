<?php

namespace App\Services;

use Illuminate\Support\Str;
use App\Models\TokenModel;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class TokenService
{

    private $userId;
    private $kodeToken;
    private $status;

    public function __construct($customUserId = null)
    {
        if ($customUserId) {
            $this->userId = $customUserId;
        } else {
            // Fallback ke Auth hanya jika tidak ada ID yang dikirim (misal beli sendiri)
            $this->userId = Auth::id();
        }

        $this->status = true;
    }

    // ... (fungsi generateKodeToken tetap sama) ...
    private function generateKodeToken()
    {
        $randomKode = null;
        $attempt = 0;
        $maxAttempt = 10;
        do {
            $attempt++;
            $randomKode = Str::random(10);
            $exists = TokenModel::where('no_token', $randomKode)->exists();
        } while ($exists && $attempt < $maxAttempt);
        return $randomKode;
    }

    public function createToken($no_transaksi)
    {
        // VALIDASI KETAT: Pastikan User ID ada
        if (!$this->userId) {
            throw new \Exception("CRITICAL: User ID penerima token tidak ditemukan / Kosong.");
        }

        $this->kodeToken = $this->generateKodeToken();

        return DB::transaction(function () use ($no_transaksi) {
            // 1. Buat Token
            $token = TokenModel::create([
                'no_token' => $this->kodeToken,
                'no_transaksi' => $no_transaksi,
                'user_id' => $this->userId, // <--- Pastikan ini ID Penerima
                'status' => $this->status,
            ]);

            // 2. Update Balance User
            $user = User::where('id', $this->userId)->lockForUpdate()->first();
            if ($user) {
                $user->balance = TokenModel::where('user_id', $this->userId)
                    ->where('status', true)
                    ->count();
                $user->save();
            }

            return $token;
        });
    }

    public function inactiveToken()
    {
        return DB::transaction(function () {
            $tokenUsed = TokenModel::where('user_id', $this->userId)->where('status', TRUE)->first();
            $tokenUsed->status = false;
            $tokenUsed->save();

            $user = User::where('id', $this->userId)->lockForUpdate()->first();
            $user->balance = TokenModel::where('user_id', $this->userId)
                ->where('status', true)
                ->count();
            $user->save();

            return $tokenUsed->no_token;
        });

    }

    public function recalculateBalance()
    {
        $user = User::where('id', $this->userId)->lockForUpdate()->first();

        if ($user) {
            $total = TokenModel::where('user_id', $this->userId)
                ->where('status', true)
                ->count();

            $user->balance = $total;
            $user->save();
        }
    }

    public function giftToken()
    {

    }

    public function tokenBalance()
    {

    }

    public function getKodeToken()
    {
        return $this->kodeToken;
    }
}
