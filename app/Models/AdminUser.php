<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AdminUser extends Model
{
    use HasFactory;

    // Menentukan tabel secara eksplisit
    protected $table = 'admin_users';

    /**
     *
     * @var array
     */
    protected $fillable = [
        'user_id',
        'nama_instansi',
        'jumlah_anggota',
        'paket_layanan',
        'tanggal_pelatihan',
        'catatan_tambahan',
    ];

    protected $casts = [
        'paket_layanan' => 'array',
        'tanggal_pelatihan' => 'date',
    ];

    /**
     * Mendapatkan user (pemilik) dari profil admin ini.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}