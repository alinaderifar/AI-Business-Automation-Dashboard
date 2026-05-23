"use client";

import { CheckCircle2, Circle } from "lucide-react";
import { Header } from "@/components/dashboard/header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useIntegrations } from "@/hooks/use-dashboard-data";
import { integrations as mockIntegrations } from "@/lib/mock-data";
import { getApiBaseUrl } from "@/lib/api";

const logos: Record<string, string> = {
  openai: "OpenAI",
  telegram: "Telegram",
  stripe: "Stripe",
  whatsapp: "WhatsApp",
  email: "Email",
};

export default function IntegrationsPage() {
  const { data: integrations, loading, source } = useIntegrations(mockIntegrations);

  return (
    <>
      <Header
        title="Integrations"
        description="API layer — Stripe, Telegram, OpenAI, and messaging channels"
        dataSource={source}
        loading={loading}
      />
      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid gap-4 md:grid-cols-2">
          {integrations.map((int) => (
            <Card key={int.id}>
              <CardContent className="flex items-start gap-4 pt-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-800 text-sm font-bold text-zinc-300">
                  {logos[int.id]?.slice(0, 2) ?? "?"}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-zinc-100">{int.name}</p>
                    {int.status === "connected" ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <Circle className="h-4 w-4 text-amber-500" />
                    )}
                  </div>
                  <p className="mt-1 text-xs text-zinc-500">{int.description}</p>
                  <Badge
                    variant={
                      int.status === "connected"
                        ? "success"
                        : int.status === "simulated"
                          ? "warning"
                          : "default"
                    }
                    className="mt-2 capitalize"
                  >
                    {int.status}
                  </Badge>
                </div>
                <Button variant="outline" size="sm">
                  {int.status === "connected" ? "Configure" : "Connect"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-sm">Laravel API backend</CardTitle>
            <CardDescription>
              Demo endpoints at <code className="text-violet-400">/api/v1/*</code>
            </CardDescription>
          </CardHeader>
          <CardContent className="font-mono text-xs text-zinc-500 space-y-1">
            <p className="text-zinc-600">Base: {getApiBaseUrl()}</p>
            <p>GET /overview</p>
            <p>GET /conversations</p>
            <p>GET /workflows</p>
            <p>GET /integrations</p>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
