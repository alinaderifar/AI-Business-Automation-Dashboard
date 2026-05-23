<?php

namespace Database\Seeders;

use App\Models\Conversation;
use App\Models\Customer;
use App\Models\Integration;
use App\Models\KnowledgeDocument;
use App\Models\Message;
use App\Models\Workflow;
use Illuminate\Database\Seeder;

class DemoDataSeeder extends Seeder
{
    public function run(): void
    {
        $this->seedCustomers();
        $this->seedConversations();
        $this->seedWorkflows();
        $this->seedIntegrations();
        $this->seedKnowledge();
    }

    private function seedCustomers(): void
    {
        $rows = [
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
            ],
        ];

        foreach ($rows as $row) {
            Customer::updateOrCreate(['id' => $row['id']], $row);
        }
    }

    private function seedConversations(): void
    {
        $activityOffsets = [
            '1' => now()->subMinutes(2),
            '2' => now()->subMinutes(8),
            '3' => now()->subHour(),
            '4' => now()->subHours(2),
            '5' => now()->subHours(3),
        ];

        $customerMap = [
            'Sarah Mitchell' => '1',
            'Emma Rodriguez' => '2',
            'James Chen' => '3',
        ];

        foreach ($this->conversationsData() as $data) {
            $lastActivity = $activityOffsets[$data['id']] ?? now();

            Conversation::updateOrCreate(
                ['id' => $data['id']],
                [
                    'customer_id' => $customerMap[$data['customer']] ?? null,
                    'customer_name' => $data['customer'],
                    'company' => $data['company'],
                    'channel' => $data['channel'],
                    'preview' => $data['preview'],
                    'sentiment' => $data['sentiment'],
                    'priority' => $data['priority'],
                    'category' => $data['category'],
                    'lead_score' => $data['lead_score'],
                    'unread' => $data['unread'],
                    'ai_summary' => $data['ai_summary'],
                    'last_activity_at' => $lastActivity,
                ]
            );

            Message::where('conversation_id', $data['id'])->delete();

            foreach ($data['messages'] as $index => $msg) {
                Message::create([
                    'conversation_id' => $data['id'],
                    'role' => $msg['role'],
                    'content' => $msg['content'],
                    'sent_at' => $lastActivity->copy()->subMinutes(count($data['messages']) - $index),
                    'sort_order' => $index + 1,
                ]);
            }
        }

        // Spread extra activity across the week for analytics chart
        $spread = [
            ['id' => '1', 'days' => 0],
            ['id' => '3', 'days' => 2],
            ['id' => '4', 'days' => 4],
        ];
        foreach ($spread as $item) {
            Conversation::where('id', $item['id'])->update([
                'last_activity_at' => now()->subDays($item['days']),
            ]);
        }
    }

    private function seedWorkflows(): void
    {
        $rows = [
            ['id' => '1', 'name' => 'Pricing inquiry → Send PDF', 'trigger' => 'Message contains "pricing" or "cost"', 'action' => 'Send pricing PDF + tag as Sales', 'enabled' => true, 'runs' => 156],
            ['id' => '2', 'name' => 'High lead score → Telegram alert', 'trigger' => 'Lead score > 80', 'action' => 'Notify @sales_team on Telegram', 'enabled' => true, 'runs' => 34],
            ['id' => '3', 'name' => 'Negative sentiment → Escalate', 'trigger' => 'Sentiment = negative', 'action' => 'Assign to human + priority urgent', 'enabled' => true, 'runs' => 12],
            ['id' => '4', 'name' => 'After hours auto-reply', 'trigger' => 'Outside business hours', 'action' => 'AI acknowledgment + next-day follow-up', 'enabled' => false, 'runs' => 0],
        ];

        foreach ($rows as $row) {
            Workflow::updateOrCreate(['id' => $row['id']], $row);
        }
    }

    private function seedIntegrations(): void
    {
        $rows = [
            ['id' => 'openai', 'name' => 'OpenAI', 'status' => 'connected', 'description' => 'GPT-4o for drafts, classification, summaries'],
            ['id' => 'telegram', 'name' => 'Telegram', 'status' => 'connected', 'description' => 'Lead alerts & escalation notifications'],
            ['id' => 'stripe', 'name' => 'Stripe', 'status' => 'connected', 'description' => 'Payment events & failed charge alerts'],
            ['id' => 'whatsapp', 'name' => 'WhatsApp Business', 'status' => 'simulated', 'description' => 'Demo channel — connect API for production'],
            ['id' => 'email', 'name' => 'Email (SMTP)', 'status' => 'simulated', 'description' => 'Inbound support@ routing'],
        ];

        foreach ($rows as $row) {
            Integration::updateOrCreate(['id' => $row['id']], $row);
        }
    }

    private function seedKnowledge(): void
    {
        $rows = [
            ['id' => '1', 'name' => 'Pricing Guide 2025.pdf', 'type' => 'PDF', 'size' => '2.4 MB', 'status' => 'indexed', 'uploaded_at_label' => 'May 18, 2025'],
            ['id' => '2', 'name' => 'FAQ - Customer Support.docx', 'type' => 'DOCX', 'size' => '890 KB', 'status' => 'indexed', 'uploaded_at_label' => 'May 12, 2025'],
            ['id' => '3', 'name' => 'Automation Case Study.pdf', 'type' => 'PDF', 'size' => '1.1 MB', 'status' => 'processing', 'uploaded_at_label' => 'May 22, 2025'],
        ];

        foreach ($rows as $row) {
            KnowledgeDocument::updateOrCreate(['id' => $row['id']], $row);
        }
    }

  /** @return list<array<string, mixed>> */
    private function conversationsData(): array
    {
        return [
            [
                'id' => '1',
                'customer' => 'Sarah Mitchell',
                'company' => 'Bright Smile Dental',
                'channel' => 'website',
                'preview' => 'Hi, I need pricing for teeth whitening for 2 people...',
                'sentiment' => 'positive',
                'priority' => 'high',
                'category' => 'sales',
                'lead_score' => 87,
                'unread' => true,
                'ai_summary' => 'High-intent pricing inquiry for couples package. Recommend sending price sheet + booking link.',
                'messages' => [
                    ['role' => 'customer', 'content' => 'Hi, I need pricing for teeth whitening for 2 people. Do you have a couples package?'],
                    ['role' => 'ai_draft', 'content' => 'Hello Sarah! Yes — we offer a Couples Whitening package at $449 (save $80 vs two singles). I can email our PDF price guide or book a free consult. Which works best?'],
                ],
            ],
            [
                'id' => '2',
                'customer' => 'James Chen',
                'company' => null,
                'channel' => 'telegram',
                'preview' => 'Payment failed again on my subscription',
                'sentiment' => 'negative',
                'priority' => 'urgent',
                'category' => 'support',
                'lead_score' => 45,
                'unread' => true,
                'ai_summary' => 'Billing issue, frustrated tone. Escalate to human; notify admin via Telegram.',
                'messages' => [
                    ['role' => 'customer', 'content' => 'Payment failed again on my subscription. This is the third time.'],
                    ['role' => 'ai_draft', 'content' => "I'm sorry for the trouble, James. I'm flagging this as urgent and connecting you with billing now. Can you confirm the email on your account?"],
                ],
            ],
            [
                'id' => '3',
                'customer' => 'Emma Rodriguez',
                'company' => 'LaunchPad Agency',
                'channel' => 'whatsapp',
                'preview' => 'Looking for someone to automate our client onboarding',
                'sentiment' => 'positive',
                'priority' => 'high',
                'category' => 'sales',
                'lead_score' => 92,
                'unread' => false,
                'ai_summary' => 'Agency seeking automation partner. High value — schedule discovery call.',
                'messages' => [
                    ['role' => 'customer', 'content' => 'Looking for someone to automate our client onboarding — forms, emails, CRM updates.'],
                    ['role' => 'staff', 'content' => 'Thanks Emma! Sending our automation case study PDF now.'],
                ],
            ],
            [
                'id' => '4',
                'customer' => 'Marcus Webb',
                'company' => 'Webb Legal',
                'channel' => 'email',
                'preview' => 'Can your system integrate with our intake forms?',
                'sentiment' => 'neutral',
                'priority' => 'normal',
                'category' => 'sales',
                'lead_score' => 74,
                'unread' => true,
                'ai_summary' => 'B2B integration question. Send technical overview + book demo.',
                'messages' => [
                    ['role' => 'customer', 'content' => 'Can your system integrate with our intake forms and Clio?'],
                    ['role' => 'ai_draft', 'content' => "Hi Marcus — yes, we integrate via API and Zapier with most legal CRMs including Clio. I'll attach our integration one-pager. Would a 20-min technical call help?"],
                ],
            ],
            [
                'id' => '5',
                'customer' => 'Unknown',
                'company' => null,
                'channel' => 'email',
                'preview' => 'CLICK HERE FOR FREE CRYPTO!!!',
                'sentiment' => 'neutral',
                'priority' => 'low',
                'category' => 'spam',
                'lead_score' => 2,
                'unread' => false,
                'ai_summary' => 'Spam detected. Auto-archive recommended.',
                'messages' => [
                    ['role' => 'customer', 'content' => 'CLICK HERE FOR FREE CRYPTO!!!'],
                ],
            ],
        ];
    }
}
