"use client";

import { Filter, Sparkles } from "lucide-react";
import { Header } from "@/components/dashboard/header";
import { ChannelBadge } from "@/components/dashboard/channel-badge";
import { LeadScore } from "@/components/dashboard/lead-score";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { conversations } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const categories = [
  { id: "all", label: "All leads", count: conversations.length },
  { id: "high_value", label: "High value", count: 1 },
  { id: "sales", label: "Sales", count: 2 },
  { id: "support", label: "Support", count: 1 },
  { id: "urgent", label: "Urgent", count: 1 },
  { id: "spam", label: "Spam", count: 1 },
];

const sorted = [...conversations]
  .filter((c) => c.category !== "spam")
  .sort((a, b) => b.lead_score - a.lead_score);

export default function LeadsPage() {
  return (
    <>
      <Header
        title="Lead Qualification"
        description="AI extracts intent, scores leads, and routes customers automatically"
      />
      <div className="flex-1 overflow-y-auto p-6">
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <Button variant="secondary" size="sm">
            <Filter className="h-3.5 w-3.5" />
            Filters
          </Button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={cn(
                "rounded-lg border px-3 py-1.5 text-xs transition-colors",
                cat.id === "all"
                  ? "border-violet-500/40 bg-violet-600/10 text-violet-200"
                  : "border-zinc-800 text-zinc-500 hover:border-zinc-700 hover:text-zinc-300"
              )}
            >
              {cat.label} ({cat.count})
            </button>
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Qualified pipeline</CardTitle>
              <CardDescription>Sorted by AI lead score — highest intent first</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {sorted.map((lead, i) => (
                <div
                  key={lead.id}
                  className="flex items-center gap-4 rounded-lg border border-zinc-800/80 bg-zinc-900/30 px-4 py-3 transition-colors hover:border-zinc-700"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-800 text-xs font-medium text-zinc-500">
                    #{i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-zinc-200">{lead.customer}</p>
                      {lead.company ? (
                        <span className="text-xs text-zinc-600">· {lead.company}</span>
                      ) : null}
                    </div>
                    <p className="mt-0.5 line-clamp-1 text-xs text-zinc-500">{lead.ai_summary}</p>
                    <div className="mt-1.5 flex items-center gap-2">
                      <ChannelBadge channel={lead.channel} />
                      <Badge variant="violet" className="capitalize">
                        {lead.category.replace("_", " ")}
                      </Badge>
                    </div>
                  </div>
                  <LeadScore score={lead.lead_score} size="lg" />
                  <Button size="sm" variant="outline">
                    Route
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-violet-400" />
                AI classification
              </CardTitle>
              <CardDescription>How leads are categorized</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-3">
                <p className="font-medium text-emerald-400">High value (80+)</p>
                <p className="mt-1 text-xs text-zinc-500">
                  Budget signals, decision-maker language, agency/B2B patterns
                </p>
              </div>
              <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-3">
                <p className="font-medium text-amber-400">Urgent / Support</p>
                <p className="mt-1 text-xs text-zinc-500">
                  Negative sentiment, billing issues, repeat contacts
                </p>
              </div>
              <div className="rounded-lg border border-violet-500/20 bg-violet-500/5 p-3">
                <p className="font-medium text-violet-400">Sales intent</p>
                <p className="mt-1 text-xs text-zinc-500">
                  Pricing, demos, integration questions
                </p>
              </div>
              <div className="rounded-lg border border-red-500/20 bg-red-500/5 p-3">
                <p className="font-medium text-red-400">Spam</p>
                <p className="mt-1 text-xs text-zinc-500">Auto-archive, no human routing</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
