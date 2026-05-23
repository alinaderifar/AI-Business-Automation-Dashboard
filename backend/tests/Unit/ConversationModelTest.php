<?php

namespace Tests\Unit;

use App\Models\Conversation;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ConversationModelTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(DatabaseSeeder::class);
    }

    public function test_to_api_array_includes_messages(): void
    {
        $conversation = Conversation::with('messages')->find('1');

        $payload = $conversation->toApiArray();

        $this->assertEquals('1', $payload['id']);
        $this->assertEquals('Sarah Mitchell', $payload['customer']);
        $this->assertNotEmpty($payload['messages']);
        $this->assertArrayHasKey('role', $payload['messages'][0]);
    }

    public function test_updated_at_label_is_human_readable(): void
    {
        $conversation = Conversation::find('1');

        $this->assertNotEmpty($conversation->updated_at_label);
        $this->assertIsString($conversation->updated_at_label);
    }
}
