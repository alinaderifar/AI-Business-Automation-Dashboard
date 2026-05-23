<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\OpenAiService;
use App\Support\DemoConversations;
use Illuminate\Http\JsonResponse;

class ConversationController extends Controller
{
    public function __construct(private OpenAiService $openAi) {}

    public function draft(string $id): JsonResponse
    {
        $conversation = DemoConversations::find($id);

        if (! $conversation) {
            return response()->json(['message' => 'Conversation not found.'], 404);
        }

        $result = $this->openAi->generateDraftReply($conversation);

        return response()->json([
            'conversation_id' => $id,
            'draft' => $result['draft'],
            'source' => $result['source'],
            'model' => $result['model'],
            'generated_at' => now()->toIso8601String(),
        ]);
    }
}
