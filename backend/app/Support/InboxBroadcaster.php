<?php

namespace App\Support;

use App\Events\InboxUpdated;
use App\Models\Conversation;
use Illuminate\Support\Facades\Config;

class InboxBroadcaster
{
    public static function conversationUpdated(Conversation $conversation, string $type, ?string $message = null): void
    {
        if (! self::isEnabled()) {
            return;
        }

        $conversation->load('messages');

        InboxUpdated::dispatch($type, $conversation->toApiArray(), $message);
    }

    public static function isEnabled(): bool
    {
        $driver = Config::get('broadcasting.default');

        return in_array($driver, ['pusher', 'ably', 'redis'], true)
            && filled(Config::get('broadcasting.connections.pusher.key'));
    }
}
