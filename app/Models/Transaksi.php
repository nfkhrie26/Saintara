<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;


class Transaksi extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'deskripsi_layanan',
        'kode_pesanan_pg',
        'id_transaksi_pg',
        'metode_pembayaran',
        'kode_pembayaran',
        'nama_vendor',
        'jumlah_bruto',
        'biaya_admin',
        'jumlah_bersih',
        'status_transaksi',
        'waktu_kadaluarsa',
        'waktu_dibayar',
        'respons_pg_mentah',
    ];

    protected $casts = [
        'waktu_kadaluarsa' => 'datetime',
        'waktu_dibayar' => 'datetime',
        'respons_pg_mentah' => 'array',
        'jumlah_bruto' => 'decimal:2',
        'biaya_admin' => 'decimal:2',
        'jumlah_bersih' => 'decimal:2',
    ];

    protected $table = 'transaksi';

    /**
     * Get the user who owns the transaction.
     */
    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function tokens()
    {
        return $this->hasMany(TokenModel::class, 'kode_pesanan_pg', 'kode_pesanan_pg');
    }

    /**
     */
    public function getStatusLabelAttribute()
    {
        return match ($this->status_transaksi) {
            'settlement' => 'Berhasil Dibayar',
            'pending' => 'Menunggu Pembayaran',
            'expired' => 'Kadaluarsa',
            'failed', 'deny' => 'Gagal',
            default => 'Tidak Diketahui',
        };
    }
}