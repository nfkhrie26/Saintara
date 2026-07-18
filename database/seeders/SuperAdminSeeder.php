<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\BiodataTes;

class SuperAdminSeeder extends Seeder
{
    // ...
    public function run(): void
    {
        // Pastikan email di sini SAMA dengan email di dalam create()
        $email = 'superadmin@gmail.com';

        if (!User::where('email', $email)->exists()) {

            User::create([
                'email' => $email, // Gunakan variabel agar konsisten
                'password' => Hash::make('password123'),
                'role' => 'super_admin',
                'status_akun' => 'active',
                'nama_lengkap' => 'Super Administrator',
                'name_panggilan' => 'Admin',
                'kota' => 'Pusat',
                'negara' => 'Indonesia',
                'jenis_kelamin' => 'Laki-laki',
            ]);

        }
        BiodataTes::create([
            'user_id' => User::where('email', 'admin1@gmail.com')->first()->id,
            'nama_lengkap' => 'Anggota Budi',
            'nama_panggilan' => 'Anggota',
            'negara' => 'Indonesia',
            'kota' => 'Pusat',
            'no_telepon' => '081234567890',
            'jenis_kelamin' => 'perempuan',
            'tanggal_lahir' => '1990-01-01',
            'golongan_darah' => 'O',
        ]);
        BiodataTes::create([
            'user_id' => User::where('email', 'admin6@gmail.com')->first()->id,
            'nama_lengkap' => 'Anggota ADMIN6',
            'nama_panggilan' => 'Anggota',
            'negara' => 'Indonesia',
            'kota' => 'Pusat',
            'no_telepon' => '037347373',
            'jenis_kelamin' => 'laki-laki',
            'tanggal_lahir' => '1990-01-01',
            'golongan_darah' => 'O',
        ]);

    }
}