<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Conversation;
use App\Models\Customer;
use App\Models\Integration;
use App\Models\KnowledgeDocument;
use App\Models\Workflow;
use App\Services\AnalyticsService;
use Illuminate\Http\JsonResponse;

class DashboardController extends Controller
{
    public function __construct(private AnalyticsService $analytics) {}

    public function overview(): JsonResponse
    {
        return response()->json($this->analytics->overview());
    }

    public function conversations(): JsonResponse
    {
        $conversations = Conversation::with('messages')
            ->orderByDesc('last_activity_at')
            ->get()
            ->map(fn (Conversation $c) => $c->toApiArray());

        return response()->json(['conversations' => $conversations]);
    }

    public function workflows(): JsonResponse
    {
        return response()->json([
            'workflows' => Workflow::orderBy('id')->get()->map->toApiArray(),
        ]);
    }

    public function customers(): JsonResponse
    {
        return response()->json([
            'customers' => Customer::withCount('conversations')
                ->orderByDesc('lead_score')
                ->get()
                ->map(fn (Customer $c) => $c->toApiArray()),
        ]);
    }

    public function leads(): JsonResponse
    {
        $leads = Conversation::with('messages')
            ->where('category', '!=', 'spam')
            ->orderByDesc('lead_score')
            ->get()
            ->map(fn (Conversation $c) => $c->toApiArray());

        return response()->json(['leads' => $leads]);
    }

    public function knowledge(): JsonResponse
    {
        return response()->json([
            'documents' => KnowledgeDocument::orderBy('id')->get()->map->toApiArray(),
        ]);
    }

    public function integrations(): JsonResponse
    {
        return response()->json([
            'integrations' => Integration::orderBy('id')->get()->map->toApiArray(),
        ]);
    }
}
