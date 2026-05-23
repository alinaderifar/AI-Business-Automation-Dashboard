<?php

namespace Tests\Unit;

use App\Services\OpenAiService;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class OpenAiServiceTest extends TestCase
{
    private OpenAiService $service;

    protected function setUp(): void
    {
        parent::setUp();
        $this->service = new OpenAiService;
    }

    public function test_is_configured_when_api_key_present(): void
    {
        Config::set('services.openai.key', 'sk-test');
        $this->assertTrue($this->service->isConfigured());

        Config::set('services.openai.key', '');
        $this->assertFalse($this->service->isConfigured());
    }

    public function test_simulated_draft_for_support_category(): void
    {
        Config::set('services.openai.key', null);

        $result = $this->service->generateDraftReply([
            'customer' => 'James Chen',
            'category' => 'support',
            'messages' => [],
        ]);

        $this->assertEquals('simulated', $result['source']);
        $this->assertStringContainsString('James', $result['draft']);
        $this->assertNull($result['model']);
    }

    public function test_simulated_draft_for_spam_category(): void
    {
        Config::set('services.openai.key', null);

        $result = $this->service->generateDraftReply([
            'customer' => 'Unknown',
            'category' => 'spam',
            'messages' => [],
        ]);

        $this->assertStringContainsString('spam', strtolower($result['draft']));
    }

    public function test_openai_draft_when_api_succeeds(): void
    {
        Config::set('services.openai.key', 'sk-test');
        Config::set('services.openai.model', 'gpt-4o-mini');

        Http::fake([
            'api.openai.com/*' => Http::response([
                'choices' => [
                    ['message' => ['content' => 'Hello, how can I help you today?']],
                ],
            ]),
        ]);

        $result = $this->service->generateDraftReply([
            'customer' => 'Sarah Mitchell',
            'company' => 'Bright Smile Dental',
            'category' => 'sales',
            'sentiment' => 'positive',
            'ai_summary' => 'Pricing inquiry',
            'messages' => [
                ['role' => 'customer', 'content' => 'Need pricing'],
            ],
        ]);

        $this->assertEquals('openai', $result['source']);
        $this->assertEquals('Hello, how can I help you today?', $result['draft']);
        $this->assertEquals('gpt-4o-mini', $result['model']);
    }

    public function test_falls_back_to_simulated_when_openai_fails(): void
    {
        Config::set('services.openai.key', 'sk-test');

        Http::fake([
            'api.openai.com/*' => Http::response(['error' => 'rate limit'], 429),
        ]);

        $result = $this->service->generateDraftReply([
            'customer' => 'Emma Rodriguez',
            'category' => 'sales',
            'messages' => [],
        ]);

        $this->assertEquals('simulated', $result['source']);
        $this->assertNotEmpty($result['draft']);
    }
}
