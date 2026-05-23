<?php

namespace Tests\Unit;

use App\Events\InboxUpdated;
use App\Models\Conversation;
use App\Support\InboxBroadcaster;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\Event;
use Tests\TestCase;

class InboxBroadcasterTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(DatabaseSeeder::class);
    }

    public function test_is_disabled_without_pusher_configuration(): void
    {
        Config::set('broadcasting.default', 'null');
        Config::set('broadcasting.connections.pusher.key', null);

        $this->assertFalse(InboxBroadcaster::isEnabled());
    }

    public function test_is_enabled_with_pusher_driver_and_key(): void
    {
        Config::set('broadcasting.default', 'pusher');
        Config::set('broadcasting.connections.pusher.key', 'test-key');

        $this->assertTrue(InboxBroadcaster::isEnabled());
    }

    public function test_conversation_updated_dispatches_event_when_enabled(): void
    {
        Config::set('broadcasting.default', 'pusher');
        Config::set('broadcasting.connections.pusher.key', 'test-key');

        Event::fake([InboxUpdated::class]);

        $conversation = Conversation::with('messages')->find('1');
        InboxBroadcaster::conversationUpdated($conversation, 'draft_updated', 'Test');

        Event::assertDispatched(InboxUpdated::class, function (InboxUpdated $event) {
            return $event->type === 'draft_updated'
                && $event->conversation['id'] === '1';
        });
    }

    public function test_conversation_updated_skips_when_disabled(): void
    {
        Config::set('broadcasting.default', 'null');
        Config::set('broadcasting.connections.pusher.key', null);

        Event::fake([InboxUpdated::class]);

        $conversation = Conversation::with('messages')->find('1');
        InboxBroadcaster::conversationUpdated($conversation, 'draft_updated');

        Event::assertNotDispatched(InboxUpdated::class);
    }
}
