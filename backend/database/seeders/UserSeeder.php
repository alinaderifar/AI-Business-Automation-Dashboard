<?php

namespace Database\Seeders;

use App\Enums\UserRole;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $users = [
            [
                'name' => 'Admin User',
                'email' => 'admin@opsai.demo',
                'password' => 'password',
                'role' => UserRole::Admin,
            ],
            [
                'name' => 'Support Agent',
                'email' => 'support@opsai.demo',
                'password' => 'password',
                'role' => UserRole::Support,
            ],
            [
                'name' => 'Sales Agent',
                'email' => 'sales@opsai.demo',
                'password' => 'password',
                'role' => UserRole::Sales,
            ],
        ];

        foreach ($users as $data) {
            User::updateOrCreate(
                ['email' => $data['email']],
                [
                    'name' => $data['name'],
                    'password' => Hash::make($data['password']),
                    'role' => $data['role']->value,
                ]
            );
        }
    }
}
