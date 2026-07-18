<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Agenda extends Model
{
    protected $fillable = [
        'judul',
        'deskripsi',
        'lokasi',
        'image',
        'tanggal_acara'
    ];

    protected $casts = [
        'tanggal_acara' => 'date',
    ];
}
