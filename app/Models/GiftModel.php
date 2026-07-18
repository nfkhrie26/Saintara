<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class GiftModel extends Model
{
    use HasFactory;

    protected $table = 'gift';

    /**
     *
     * @var array
     */
    protected $fillable = [
        'pengirim_id',
        'penerima_id',
        'message',
        'jumlah_token'
    ];

    /**
     */
    public function pengirim()
    {
        return $this->belongsTo(User::class, 'pengirim_id');
    }

    public function penerima()
    {
        return $this->belongsTo(User::class, 'penerima_id');
    }
}