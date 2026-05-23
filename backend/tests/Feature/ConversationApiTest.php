<?php

namespace Tests\Feature;

use App\Models\Conversation;
use App\Models\Message;
use Illuminate\Support\Facades\Event;
use Tests\ApiTestCase;

class ConversationApiTest extends ApiTestCase
{
    public function test_draft_generates_simulated_reply_without_openai_key(): void
    {
        $response = $this->withHeaders($this->authHeaders())
            ->postJson('/api/v1/conversations/1/draft');

        $response->assertOk()
            ->assertJsonPath('conversation_id', '1')
            ->assertJsonPath('source', 'simulated')
            ->assertJsonStructure(['draft', 'generated_at']);

        $this->assertDatabaseHas('messages', [
            'conversation_id' => '1',
            'role' => 'ai_draft',
        ]);
    }

    public function test_draft_returns_404_for_unknown_conversation(): void
    {
        $this->withHeaders($this->authHeaders())
            ->postJson('/api/v1/conversations/unknown/draft')
            ->assertNotFound();
    }

    public function test_draft_requires_authentication(): void
    {
        $this->postJson('/api/v1/conversations/1/draft')
            ->assertUnauthorized();
    }

    public function test_draft_replaces_existing_ai_draft_message(): void
    {
        $this->withHeaders($this->authHeaders())
            ->postJson('/api/v1/conversations/2/draft')
            ->assertOk();

        $count = Message::where('conversation_id', '2')
            ->where('role', 'ai_draft')
            ->count();

        $this->assertEquals(1, $count);
    }

    public function test_simulate_incoming_adds_customer_message(): void
    {
        Event::fake();

        $response = $this->withHeaders($this->authHeaders())
            ->postJson('/api/v1/inbox/simulate-incoming', [
                'conversation_id' => '3',
                'content' => 'Test incoming message from PHPUnit',
            ]);

        $response->assertOk()
            ->assertJsonPath('conversation.id', '3');

        $this->assertDatabaseHas('messages', [
            'conversation_id' => '3',
            'role' => 'customer',
            'content' => 'Test incoming message from PHPUnit',
        ]);

        $conversation = Conversation::find('3');
        $this->assertTrue($conversation->unread);
    }
}
