<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PersonalUser extends Model
{
    use HasFactory;

    protected $table = 'personal_users';

    /**
     *
     * @var array
     */
    protected $fillable = [
        'user_id',
        'tanggal_lahir',
    ];

    /**
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}