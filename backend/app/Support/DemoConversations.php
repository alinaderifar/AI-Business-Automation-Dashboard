<?php

namespace App\Support;

class DemoConversations
{
    public static function all(): array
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
                'updated_at' => '2m ago',
                'ai_summary' => 'High-intent pricing inquiry for couples package. Recommend sending price sheet + booking link.',
                'messages' => [
                    ['id' => 'm1', 'role' => 'customer', 'content' => 'Hi, I need pricing for teeth whitening for 2 people. Do you have a couples package?', 'time' => '10:42 AM'],
                    ['id' => 'm2', 'role' => 'ai_draft', 'content' => 'Hello Sarah! Yes — we offer a Couples Whitening package at $449 (save $80 vs two singles). I can email our PDF price guide or book a free consult. Which works best?', 'time' => '10:42 AM'],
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
                'updated_at' => '8m ago',
                'ai_summary' => 'Billing issue, frustrated tone. Escalate to human; notify admin via Telegram.',
                'messages' => [
                    ['id' => 'm1', 'role' => 'customer', 'content' => 'Payment failed again on my subscription. This is the third time.', 'time' => '10:35 AM'],
                    ['id' => 'm2', 'role' => 'ai_draft', 'content' => "I'm sorry for the trouble, James. I'm flagging this as urgent and connecting you with billing now. Can you confirm the email on your account?", 'time' => '10:35 AM'],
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
                'updated_at' => '1h ago',
                'ai_summary' => 'Agency seeking automation partner. High value — schedule discovery call.',
                'messages' => [
                    ['id' => 'm1', 'role' => 'customer', 'content' => 'Looking for someone to automate our client onboarding — forms, emails, CRM updates.', 'time' => '9:20 AM'],
                    ['id' => 'm2', 'role' => 'staff', 'content' => 'Thanks Emma! Sending our automation case study PDF now.', 'time' => '9:45 AM'],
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
                'updated_at' => '2h ago',
                'ai_summary' => 'B2B integration question. Send technical overview + book demo.',
                'messages' => [
                    ['id' => 'm1', 'role' => 'customer', 'content' => 'Can your system integrate with our intake forms and Clio?', 'time' => '8:15 AM'],
                    ['id' => 'm2', 'role' => 'ai_draft', 'content' => "Hi Marcus — yes, we integrate via API and Zapier with most legal CRMs including Clio. I'll attach our integration one-pager. Would a 20-min technical call help?", 'time' => '8:15 AM'],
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
                'updated_at' => '3h ago',
                'ai_summary' => 'Spam detected. Auto-archive recommended.',
                'messages' => [
                    ['id' => 'm1', 'role' => 'customer', 'content' => 'CLICK HERE FOR FREE CRYPTO!!!', 'time' => '7:00 AM'],
                ],
            ],
        ];
    }

    public static function find(string $id): ?array
    {
        foreach (self::all() as $conversation) {
            if ($conversation['id'] === $id) {
                return $conversation;
            }
        }

        return null;
    }
}
