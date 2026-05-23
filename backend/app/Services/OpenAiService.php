<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;

class OpenAiService
{
    public function isConfigured(): bool
    {
        return filled(config('services.openai.key'));
    }

    /**
     * @param  array<string, mixed>  $conversation
     * @return array{draft: string, source: string, model: string|null}
     */
    public function generateDraftReply(array $conversation): array
    {
        if ($this->isConfigured()) {
            try {
                return $this->callOpenAi($conversation);
            } catch (\Throwable $e) {
                report($e);
            }
        }

        return [
            'draft' => $this->simulatedDraft($conversation),
            'source' => 'simulated',
            'model' => null,
        ];
    }

    /**
     * @param  array<string, mixed>  $conversation
     * @return array{draft: string, source: string, model: string}
     */
    private function callOpenAi(array $conversation): array
    {
        $model = config('services.openai.model', 'gpt-4o-mini');
        $customer = $conversation['customer'] ?? 'Customer';
        $company = $conversation['company'] ?? 'N/A';
        $summary = $conversation['ai_summary'] ?? '';
        $sentiment = $conversation['sentiment'] ?? 'neutral';
        $category = $conversation['category'] ?? 'general';

        $thread = collect($conversation['messages'] ?? [])
            ->map(fn ($m) => strtoupper($m['role']).': '.$m['content'])
            ->implode("\n");

        $system = <<<PROMPT
You are a professional customer operations assistant for a B2B SaaS and services business.
Write a concise, helpful reply the support/sales team can send. Match the customer's tone.
Be specific and actionable. Do not mention that you are an AI. Max 120 words.
PROMPT;

        $user = <<<PROMPT
Customer: {$customer} ({$company})
Sentiment: {$sentiment}
Category: {$category}
AI summary: {$summary}

Conversation:
{$thread}

Write the next reply to the customer.
PROMPT;

        $response = Http::withToken(config('services.openai.key'))
            ->timeout(30)
            ->post('https://api.openai.com/v1/chat/completions', [
                'model' => $model,
                'messages' => [
                    ['role' => 'system', 'content' => $system],
                    ['role' => 'user', 'content' => $user],
                ],
                'temperature' => 0.7,
                'max_tokens' => 220,
            ]);

        if (! $response->successful()) {
            throw new \RuntimeException('OpenAI API error: '.$response->body());
        }

        $draft = trim($response->json('choices.0.message.content', ''));

        if ($draft === '') {
            throw new \RuntimeException('OpenAI returned an empty draft.');
        }

        return [
            'draft' => $draft,
            'source' => 'openai',
            'model' => $model,
        ];
    }

    /**
     * @param  array<string, mixed>  $conversation
     */
    private function simulatedDraft(array $conversation): string
    {
        $name = Str::before($conversation['customer'] ?? 'there', ' ');
        $category = $conversation['category'] ?? 'sales';

        return match ($category) {
            'spam' => 'This message has been flagged as spam and archived. No reply will be sent.',
            'support' => "Hi {$name}, I'm sorry you're experiencing this issue. I've escalated this to our billing team and they'll follow up within the hour. Can you confirm the email on your account?",
            'sales', 'high_value' => "Hi {$name}, thanks for reaching out! I'd be happy to help — I can send our pricing guide or book a quick 15-minute call. Which would you prefer?",
            default => "Hi {$name}, thanks for your message. I'm here to help and will get you the right information shortly.",
        };
    }
}
