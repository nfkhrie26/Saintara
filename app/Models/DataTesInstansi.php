<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class DataTesInstansi extends Model
{
    use HasFactory;

    protected $table = 'data_tes_instansi';

    /**
     *
     * @var array
     */
    protected $fillable = [
        'admin_id',
        'nama_instansi',
        'jumlah_peserta',
        'email',
        'alamat',
    ];

    public function userAdmin()
    {
        return $this->belongsTo(User::class);
    }
}