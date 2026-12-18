<?php

namespace Database\Seeders;

use App\Models\Admin;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminSeeder extends Seeder
{
    public function run(): void
    {
        $admin = Admin::create([
            'name' => 'Site Owner',
            'email' => 'owner@example.com',
            'password' => Hash::make(env('SEED_ADMIN_PASSWORD')),
        ]);
        $admin->assignRole('Super-Admin');
    }
}
