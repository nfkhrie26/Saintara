<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class TokenModel extends Model
{
    use HasFactory;

    // Menentukan tabel secara eksplisit
    protected $table = 'tokens';

    /**
     * Atribut yang boleh diisi secara massal.
     *
     * @var array
     */
    protected $fillable = [
        'no_token',
        'no_transaksi',
        'user_id',
        'status',
    ];

    /**
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function transaksi()
    {
        return $this->belongsTo(Transaksi::class, 'kode_pesanan_pg', 'kode_pesanan_pg');
    }
}