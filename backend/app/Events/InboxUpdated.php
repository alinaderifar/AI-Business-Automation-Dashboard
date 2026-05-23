<?php

namespace App\Events;

use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class InboxUpdated implements ShouldBroadcastNow
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    /**
     * @param  array<string, mixed>  $conversation
     */
    public function __construct(
        public string $type,
        public array $conversation,
        public ?string $message = null,
    ) {}

    public function broadcastOn(): array
    {
        return [new PrivateChannel('opsai.inbox')];
    }

    public function broadcastAs(): string
    {
        return 'inbox.updated';
    }

    /**
     * @return array<string, mixed>
     */
    public function broadcastWith(): array
    {
        return [
            'type' => $this->type,
            'conversation' => $this->conversation,
            'message' => $this->message,
            'timestamp' => now()->toIso8601String(),
        ];
    }
}
