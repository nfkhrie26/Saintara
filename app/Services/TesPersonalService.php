<?php

namespace App\Services;

use Illuminate\Support\Str;
use App\Models\TokenModel;
use App\Models\BiodataTes;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class TesPersonalService
{
    private $userId;

    public function __construct($userId)
    {
        // Pastikan $userId diinisialisasi saat Service dibuat
        $this->userId = $userId;
    }

    /**
     * Memeriksa apakah pengguna memiliki token aktif untuk mengakses tes.
     * * @return bool Mengembalikan true jika pengguna memiliki token aktif.
     * @throws \Exception Jika pengguna tidak memiliki token aktif.
     */
    public function generateTes(): bool
    {
        $balanceToken = TokenModel::where('user_id', $this->userId)->where('status', true)->count();

        if ($balanceToken === 0) {
            throw new \Exception('Anda tidak memiliki token aktif, silakan membeli token terlebih dahulu.');
        }
        return true;
    }

    public function submitTes(array $biodata)
    {
        $balanceToken = TokenModel::where('user_id', $this->userId)->where('status', true)->count();

        if ($balanceToken === 0) {
            throw new \Exception('Anda tidak memiliki token aktif, silakan membeli token terlebih dahulu.');
        }
        $user = User::where('id', $this->userId)->lockForUpdate()->first();
        $user->balance = TokenModel::where('user_id', $this->userId)
                                        ->where('status', true)
                                        ->count();
        $user->save();

        return DB::transaction(function() use ($biodata){
            $biodataTes = BiodataTes::create([
                'user_id' => $this->userId,
                'nama_lengkap' => $biodata['nama_lengkap']??null,
                'nama_panggilan' => $biodata['nama_panggilan']??null,
                'negara' => $biodata['negara']??null,
                'kota' => $biodata['kota']??null,
                'no_telepon' => $biodata['no_telepon']??null,
                'jenis_kelamin' => $biodata['jenis_kelamin']??null,
                'tanggal_lahir' => $biodata['tanggal_lahir'],
                'golongan_darah' => $biodata['golongan_darah']??null
            ]);

            return $biodataTes;
        });
    }

    public function hasilTesPersonal()
    {
        // ... kode hasilTesPersonal ...
    }
}