<?php
namespace App\Services;

use App\Models\DataTesInstansi;
use Illuminate\Support\Facades\DB;

class TesInstansiService
{
    private $userId;

    public function __construct($userId){
        $this->userId = $userId;
    }

    public function submitTes($idInstansi, $dataTes)
    {
        return DB::transaction(function () use ($idInstansi, $dataTes){
            $tesMassal = DataTesInstansi::create([
                'jumlah_peserta' => $dataTes['jumlah_peserta'],
                'admin_id' => $idInstansi,
                'email' => $dataTes['email'],
                'alamat' => $dataTes['alamat']
            ]);

            return $tesMassal;
        });
    }
}