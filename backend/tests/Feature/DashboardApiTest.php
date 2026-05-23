<?php

namespace Tests\Feature;

use App\Models\User;
use Laravel\Sanctum\Sanctum;
use Tests\ApiTestCase;

class DashboardApiTest extends ApiTestCase
{
    public function test_overview_returns_stats_and_charts(): void
    {
        $response = $this->withHeaders($this->authHeaders())
            ->getJson('/api/v1/overview');

        $response->assertOk()
            ->assertJsonStructure([
                'stats' => [['label', 'value', 'change', 'trend']],
                'lead_volume' => [['day', 'leads', 'qualified']],
                'sentiment' => [['name', 'value']],
            ]);
    }

    public function test_conversations_returns_seeded_threads(): void
    {
        $response = $this->withHeaders($this->authHeaders())
            ->getJson('/api/v1/conversations');

        $response->assertOk()
            ->assertJsonCount(5, 'conversations')
            ->assertJsonStructure([
                'conversations' => [[
                    'id', 'customer', 'channel', 'messages',
                ]],
            ]);
    }

    public function test_customers_returns_crm_profiles(): void
    {
        $response = $this->withHeaders($this->authHeaders())
            ->getJson('/api/v1/customers');

        $response->assertOk()
            ->assertJsonCount(3, 'customers')
            ->assertJsonFragment(['name' => 'Sarah Mitchell']);
    }

    public function test_workflows_admin_only(): void
    {
        Sanctum::actingAs(User::where('role', 'admin')->firstOrFail());
        $this->getJson('/api/v1/workflows')
            ->assertOk()
            ->assertJsonCount(4, 'workflows');

        Sanctum::actingAs(User::where('role', 'sales')->firstOrFail());
        $this->getJson('/api/v1/workflows')->assertForbidden();
    }

    public function test_knowledge_admin_and_support_only(): void
    {
        Sanctum::actingAs(User::where('role', 'support')->firstOrFail());
        $this->getJson('/api/v1/knowledge')
            ->assertOk()
            ->assertJsonCount(3, 'documents');

        Sanctum::actingAs(User::where('role', 'sales')->firstOrFail());
        $this->getJson('/api/v1/knowledge')->assertForbidden();
    }

    public function test_leads_admin_and_sales_only(): void
    {
        Sanctum::actingAs(User::where('role', 'sales')->firstOrFail());
        $response = $this->getJson('/api/v1/leads');

        $response->assertOk()->assertJsonStructure(['leads']);

        $leads = $response->json('leads');
        $this->assertNotEmpty($leads);
        foreach ($leads as $lead) {
            $this->assertNotEquals('spam', $lead['category']);
        }

        Sanctum::actingAs(User::where('role', 'support')->firstOrFail());
        $this->getJson('/api/v1/leads')->assertForbidden();
    }

    public function test_integrations_admin_only(): void
    {
        Sanctum::actingAs(User::where('role', 'admin')->firstOrFail());
        $this->getJson('/api/v1/integrations')
            ->assertOk()
            ->assertJsonFragment(['id' => 'openai']);

        Sanctum::actingAs(User::where('role', 'support')->firstOrFail());
        $this->getJson('/api/v1/integrations')->assertForbidden();
    }

    public function test_dashboard_routes_require_authentication(): void
    {
        $this->getJson('/api/v1/overview')->assertUnauthorized();
        $this->getJson('/api/v1/conversations')->assertUnauthorized();
    }
}
