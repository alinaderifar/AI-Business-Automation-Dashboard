<?php

namespace Tests\Unit;

use App\Models\Conversation;
use App\Services\AnalyticsService;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AnalyticsServiceTest extends TestCase
{
    use RefreshDatabase;

    private AnalyticsService $analytics;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(DatabaseSeeder::class);
        $this->analytics = new AnalyticsService;
    }

    public function test_overview_returns_expected_structure(): void
    {
        $overview = $this->analytics->overview();

        $this->assertArrayHasKey('stats', $overview);
        $this->assertArrayHasKey('lead_volume', $overview);
        $this->assertArrayHasKey('sentiment', $overview);
        $this->assertCount(4, $overview['stats']);
        $this->assertCount(7, $overview['lead_volume']);
        $this->assertCount(3, $overview['sentiment']);
    }

    public function test_sentiment_percentages_sum_to_one_hundred(): void
    {
        $sentiment = $this->analytics->overview()['sentiment'];
        $total = array_sum(array_column($sentiment, 'value'));

        $this->assertEquals(100, $total);
    }

    public function test_qualified_leads_stat_reflects_non_spam_pipeline(): void
    {
        $expected = Conversation::where('category', '!=', 'spam')
            ->where('lead_score', '>=', 50)
            ->count();

        $stats = collect($this->analytics->overview()['stats']);
        $qualified = $stats->firstWhere('label', 'Qualified leads');

        $this->assertNotNull($qualified);
        $this->assertEquals((string) $expected, $qualified['value']);
    }
}
