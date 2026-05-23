<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Support\DemoConversations;
use Illuminate\Http\JsonResponse;

class DashboardController extends Controller
{
    public function overview(): JsonResponse
    {
        return response()->json([
            'stats' => [
                ['label' => 'Active conversations', 'value' => 47, 'change' => '+12%', 'trend' => 'up'],
                ['label' => 'AI handled today', 'value' => '68%', 'change' => '+5%', 'trend' => 'up'],
                ['label' => 'Avg response time', 'value' => '2.4m', 'change' => '-18%', 'trend' => 'up'],
                ['label' => 'Qualified leads', 'value' => 23, 'change' => '+8', 'trend' => 'up'],
            ],
            'lead_volume' => [
                ['day' => 'Mon', 'leads' => 12, 'qualified' => 8],
                ['day' => 'Tue', 'leads' => 18, 'qualified' => 11],
                ['day' => 'Wed', 'leads' => 15, 'qualified' => 9],
                ['day' => 'Thu', 'leads' => 22, 'qualified' => 14],
                ['day' => 'Fri', 'leads' => 28, 'qualified' => 19],
                ['day' => 'Sat', 'leads' => 14, 'qualified' => 7],
                ['day' => 'Sun', 'leads' => 9, 'qualified' => 5],
            ],
            'sentiment' => [
                ['name' => 'Positive', 'value' => 62],
                ['name' => 'Neutral', 'value' => 28],
                ['name' => 'Negative', 'value' => 10],
            ],
        ]);
    }

    public function conversations(): JsonResponse
    {
        return response()->json([
            'conversations' => DemoConversations::all(),
        ]);
    }

    public function workflows(): JsonResponse
    {
        return response()->json([
            'workflows' => [
                ['id' => '1', 'name' => 'Pricing inquiry → Send PDF', 'trigger' => 'Message contains "pricing" or "cost"', 'action' => 'Send pricing PDF + tag as Sales', 'enabled' => true, 'runs' => 156],
                ['id' => '2', 'name' => 'High lead score → Telegram alert', 'trigger' => 'Lead score > 80', 'action' => 'Notify @sales_team on Telegram', 'enabled' => true, 'runs' => 34],
                ['id' => '3', 'name' => 'Negative sentiment → Escalate', 'trigger' => 'Sentiment = negative', 'action' => 'Assign to human + priority urgent', 'enabled' => true, 'runs' => 12],
                ['id' => '4', 'name' => 'After hours auto-reply', 'trigger' => 'Outside business hours', 'action' => 'AI acknowledgment + next-day follow-up', 'enabled' => false, 'runs' => 0],
            ],
        ]);
    }

    public function customers(): JsonResponse
    {
        return response()->json([
            'customers' => [
                [
                    'id' => '1',
                    'name' => 'Sarah Mitchell',
                    'company' => 'Bright Smile Dental',
                    'email' => 'sarah@brightsmile.demo',
                    'phone' => '+1 555-0142',
                    'lead_score' => 87,
                    'tags' => ['Sales', 'Pricing', 'High intent'],
                    'notes' => 'Interested in couples whitening package. Follow up Thursday.',
                    'ai_summary' => 'Dental clinic owner, repeat inquiry pattern, strong conversion likelihood.',
                    'total_conversations' => 4,
                    'last_contact' => '2m ago',
                ],
                [
                    'id' => '2',
                    'name' => 'Emma Rodriguez',
                    'company' => 'LaunchPad Agency',
                    'email' => 'emma@launchpad.demo',
                    'phone' => '+1 555-0198',
                    'lead_score' => 92,
                    'tags' => ['Agency', 'Automation', 'High value'],
                    'notes' => 'Discovery call booked for Friday 2pm.',
                    'ai_summary' => 'Decision-maker at mid-size agency. Budget signals in conversation.',
                    'total_conversations' => 7,
                    'last_contact' => '1h ago',
                ],
                [
                    'id' => '3',
                    'name' => 'James Chen',
                    'company' => null,
                    'email' => 'j.chen@email.demo',
                    'phone' => null,
                    'lead_score' => 45,
                    'tags' => ['Support', 'Billing', 'At risk'],
                    'notes' => 'Escalated to billing team. Monitor churn risk.',
                    'ai_summary' => 'Recurring payment failures. Sentiment trending negative.',
                    'total_conversations' => 12,
                    'last_contact' => '8m ago',
                ],
            ],
        ]);
    }

    public function leads(): JsonResponse
    {
        $content = json_decode($this->conversations()->getContent(), true);

        return response()->json([
            'leads' => collect($content['conversations'] ?? [])
                ->filter(fn ($c) => ($c['category'] ?? '') !== 'spam')
                ->sortByDesc('lead_score')
                ->values()
                ->all(),
        ]);
    }

    public function knowledge(): JsonResponse
    {
        return response()->json([
            'documents' => [
                ['id' => '1', 'name' => 'Pricing Guide 2025.pdf', 'type' => 'PDF', 'size' => '2.4 MB', 'status' => 'indexed', 'uploaded_at' => 'May 18, 2025'],
                ['id' => '2', 'name' => 'FAQ - Customer Support.docx', 'type' => 'DOCX', 'size' => '890 KB', 'status' => 'indexed', 'uploaded_at' => 'May 12, 2025'],
                ['id' => '3', 'name' => 'Automation Case Study.pdf', 'type' => 'PDF', 'size' => '1.1 MB', 'status' => 'processing', 'uploaded_at' => 'May 22, 2025'],
            ],
        ]);
    }

    public function integrations(): JsonResponse
    {
        return response()->json([
            'integrations' => [
                ['id' => 'openai', 'name' => 'OpenAI', 'status' => 'connected', 'description' => 'GPT-4o for drafts, classification, summaries'],
                ['id' => 'telegram', 'name' => 'Telegram', 'status' => 'connected', 'description' => 'Lead alerts & escalation notifications'],
                ['id' => 'stripe', 'name' => 'Stripe', 'status' => 'connected', 'description' => 'Payment events & failed charge alerts'],
                ['id' => 'whatsapp', 'name' => 'WhatsApp Business', 'status' => 'simulated', 'description' => 'Demo channel — connect API for production'],
                ['id' => 'email', 'name' => 'Email (SMTP)', 'status' => 'simulated', 'description' => 'Inbound support@ routing'],
            ],
        ]);
    }
}
