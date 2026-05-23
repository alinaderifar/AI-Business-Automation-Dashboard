<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Conversation;
use App\Models\Message;
use App\Support\InboxBroadcaster;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class InboxSimulationController extends Controller
{
    /**
     * Simulate an incoming customer message (demo / portfolio).
     */
    public function incomingMessage(Request $request): JsonResponse
    {
        $data = $request->validate([
            'conversation_id' => ['nullable', 'string'],
            'content' => ['nullable', 'string', 'max:2000'],
        ]);

        $conversation = isset($data['conversation_id'])
            ? Conversation::find($data['conversation_id'])
            : Conversation::where('category', '!=', 'spam')->inRandomOrder()->first();

        if (! $conversation) {
            return response()->json(['message' => 'No conversation available.'], 404);
        }

        $content = $data['content'] ?? 'Hi — I had another question about your services. Are you available this week?';

        $nextOrder = (int) $conversation->messages()->max('sort_order') + 1;

        Message::create([
            'conversation_id' => $conversation->id,
            'role' => 'customer',
            'content' => $content,
            'sent_at' => now(),
            'sort_order' => $nextOrder,
        ]);

        $conversation->update([
            'unread' => true,
            'preview' => mb_substr($content, 0, 120),
            'last_activity_at' => now(),
        ]);

        $conversation->refresh()->load('messages');

        InboxBroadcaster::conversationUpdated($conversation, 'incoming_message', 'New customer message received');

        return response()->json([
            'message' => 'Incoming message simulated.',
            'conversation' => $conversation->toApiArray(),
        ]);
    }
}
