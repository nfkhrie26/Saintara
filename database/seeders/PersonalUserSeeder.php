<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class PersonalUserSeeder extends Seeder
{
    // ...
    public function run(): void
    {
        // Pastikan email di sini SAMA dengan email di dalam create()
        $email = 'personal2@gmail.com';

        if (!User::where('email', $email)->exists()) {

            User::create([
                'email' => $email, // Gunakan variabel agar konsisten
                'password' => Hash::make('password123'),
                'role' => 'personal',
                'status_akun' => 'active',
                'nama_lengkap' => 'muhammad ramadhan',
                'name_panggilan' => 'usup',
                'kota' => 'Pusat',
                'negara' => 'Indonesia',
                'jenis_kelamin' => 'Laki-laki',
            ]);
        }
    }
}
