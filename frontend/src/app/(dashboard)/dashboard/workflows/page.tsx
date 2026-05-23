"use client";

import { Plus, Zap } from "lucide-react";
import { Header } from "@/components/dashboard/header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useWorkflows } from "@/hooks/use-dashboard-data";
import { workflows as mockWorkflows } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export default function WorkflowsPage() {
  const { data: workflows, loading, source } = useWorkflows(mockWorkflows);

  return (
    <>
      <Header
        title="Workflow Automation"
        description="If-this-then-that rules that run your customer operations on autopilot"
        dataSource={source}
        loading={loading}
      />
      <div className="flex-1 overflow-y-auto p-6">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-zinc-500">
            {workflows.filter((w) => w.enabled).length} active workflows ·{" "}
            {workflows.reduce((a, w) => a + w.runs, 0)} total runs
          </p>
          <Button>
            <Plus className="h-4 w-4" />
            New workflow
          </Button>
        </div>

        <div className="grid gap-4">
          {workflows.map((wf) => (
            <Card
              key={wf.id}
              className={cn(!wf.enabled && "opacity-60")}
            >
              <CardContent className="flex items-center gap-4 py-4">
                <div
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-lg",
                    wf.enabled ? "bg-violet-600/15" : "bg-zinc-800"
                  )}
                >
                  <Zap
                    className={cn(
                      "h-5 w-5",
                      wf.enabled ? "text-violet-400" : "text-zinc-600"
                    )}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-zinc-100">{wf.name}</p>
                    <Badge variant={wf.enabled ? "success" : "default"}>
                      {wf.enabled ? "Active" : "Paused"}
                    </Badge>
                  </div>
                  <div className="mt-2 grid gap-1 text-xs sm:grid-cols-2">
                    <p>
                      <span className="text-zinc-600">When: </span>
                      <span className="text-zinc-400">{wf.trigger}</span>
                    </p>
                    <p>
                      <span className="text-zinc-600">Then: </span>
                      <span className="text-violet-300">{wf.action}</span>
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-semibold tabular-nums text-zinc-200">
                    {wf.runs}
                  </p>
                  <p className="text-[10px] text-zinc-600">runs</p>
                </div>
                <Button variant="outline" size="sm">
                  Edit
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="mt-6 border-dashed border-zinc-700">
          <CardHeader>
            <CardTitle className="text-sm">Example automations clients love</CardTitle>
            <CardDescription>Simple rules that look enterprise-grade</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-2 text-xs text-zinc-500 sm:grid-cols-2">
            <p>→ If customer asks pricing → send PDF + tag Sales</p>
            <p>→ If lead score &gt; 80 → notify Telegram</p>
            <p>→ If sentiment negative → escalate to human</p>
            <p>→ If payment fails → alert admin + auto-reply</p>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
