<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Conversation;
use App\Models\Message;
use App\Services\OpenAiService;
use App\Support\InboxBroadcaster;
use Illuminate\Http\JsonResponse;

class ConversationController extends Controller
{
    public function __construct(private OpenAiService $openAi) {}

    public function draft(string $id): JsonResponse
    {
        $conversation = Conversation::with('messages')->find($id);

        if (! $conversation) {
            return response()->json(['message' => 'Conversation not found.'], 404);
        }

        $result = $this->openAi->generateDraftReply($conversation->toAiContext());

        $nextOrder = (int) $conversation->messages()->max('sort_order') + 1;
        $conversation->messages()->where('role', 'ai_draft')->delete();

        Message::create([
            'conversation_id' => $conversation->id,
            'role' => 'ai_draft',
            'content' => $result['draft'],
            'sent_at' => now(),
            'sort_order' => $nextOrder,
        ]);

        $conversation->update(['last_activity_at' => now()]);
        $conversation->refresh()->load('messages');

        InboxBroadcaster::conversationUpdated($conversation, 'draft_updated', 'AI draft generated');

        return response()->json([
            'conversation_id' => $id,
            'draft' => $result['draft'],
            'source' => $result['source'],
            'model' => $result['model'],
            'generated_at' => now()->toIso8601String(),
        ]);
    }
}
