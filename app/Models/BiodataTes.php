<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class BiodataTes extends Model
{
    use HasFactory;

    protected $table = 'biodata_tes';

    /**
     *
     * @var array
     */
    protected $fillable = [
        'user_id',
        'nama_lengkap',
        'nama_panggilan',
        'negara',
        'kota',
        'no_telepon',
        'jenis_kelamin',
        'tanggal_lahir',
        'golongan_darah'
    ];

    /**
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}