<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Database\Eloquent\Relations\HasOne;

class User extends Authenticatable
{
    use HasFactory, Notifiable;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'nama_lengkap',
        'name_panggilan',
        'email',
        'password',
        'kota',
        'negara',
        'jenis_kelamin',
        'role',
        'status_akun',
        'balance'
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }


    /**
     * Relasi ke profil personal
     */
    public function personalUser(): HasOne
    {
        return $this->hasOne(PersonalUser::class);
    }

    /**
     * Relasi ke profil admin
     */
    public function adminUser(): HasOne
    {
        return $this->hasOne(AdminUser::class);
    }

    public function dataTesInstansi()
    {
        // return $this->hasMany(Tes::class);
    }

    public function transaksi()
    {
        return $this->hasMany(transaksi::class);
    }


}