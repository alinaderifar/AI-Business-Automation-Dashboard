<?php

namespace Tests;

use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;

abstract class ApiTestCase extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(DatabaseSeeder::class);
    }

    protected function actingAsRole(string $role): User
    {
        $user = User::where('role', $role)->firstOrFail();
        Sanctum::actingAs($user);

        return $user;
    }

    protected function bearerTokenFor(string $role): string
    {
        $user = User::where('role', $role)->firstOrFail();

        return $user->createToken('test')->plainTextToken;
    }

    protected function authHeaders(string $role = 'admin'): array
    {
        return [
            'Authorization' => 'Bearer '.$this->bearerTokenFor($role),
            'Accept' => 'application/json',
        ];
    }
}
