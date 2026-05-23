"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  Bot,
  Check,
  Loader2,
  MessageSquare,
  Radio,
  RefreshCw,
  Sparkles,
  Tag,
  UserRound,
} from "lucide-react";
import { Header } from "@/components/dashboard/header";
import { LiveIndicator } from "@/components/dashboard/live-indicator";
import { ChannelBadge } from "@/components/dashboard/channel-badge";
import { LeadScore } from "@/components/dashboard/lead-score";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useConversations } from "@/hooks/use-dashboard-data";
import { useInboxRealtime } from "@/hooks/use-inbox-realtime";
import {
  generateConversationDraft,
  simulateIncomingMessage,
  type DraftSource,
} from "@/lib/api";
import type { InboxRealtimePayload } from "@/lib/echo";
import { conversations as mockConversations } from "@/lib/mock-data";
import type { Conversation, Message } from "@/lib/types";
import { cn } from "@/lib/utils";

function categoryVariant(
  category: Conversation["category"]
): "default" | "success" | "warning" | "danger" | "violet" {
  switch (category) {
    case "high_value":
    case "sales":
      return "violet";
    case "urgent":
    case "support":
      return "warning";
    case "spam":
      return "danger";
    default:
      return "default";
  }
}

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function formatTime() {
  return new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

export default function InboxPage() {
  const { data: conversations, loading, source, refetch } =
    useConversations(mockConversations);
  const [selectedId, setSelectedId] = useState(mockConversations[0]?.id ?? "");
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [draftMeta, setDraftMeta] = useState<
    Record<string, { source: DraftSource; model: string | null }>
  >({});
  const [generating, setGenerating] = useState(false);
  const [simulating, setSimulating] = useState(false);
  const [draftError, setDraftError] = useState<string | null>(null);
  const [liveNotice, setLiveNotice] = useState<string | null>(null);

  const applyConversationUpdate = useCallback((payload: InboxRealtimePayload) => {
    const draft = payload.conversation.messages.find((m) => m.role === "ai_draft");
    if (draft) {
      setDrafts((prev) => ({ ...prev, [payload.conversation.id]: draft.content }));
    }
    refetch();
    if (payload.message) {
      setLiveNotice(payload.message);
      window.setTimeout(() => setLiveNotice(null), 4000);
    }
  }, [refetch]);

  const { status: liveStatus } = useInboxRealtime(applyConversationUpdate);

  useEffect(() => {
    if (!conversations.length) return;
    const stillExists = conversations.some((c) => c.id === selectedId);
    if (!stillExists) {
      setSelectedId(conversations[0].id);
    }
  }, [conversations, selectedId]);

  const selected =
    conversations.find((c) => c.id === selectedId) ?? conversations[0];

  const displayMessages = useMemo((): Message[] => {
    if (!selected) return [];

    const override = drafts[selected.id];
    const hasDraft = selected.messages.some((m) => m.role === "ai_draft");

    if (!override) {
      return selected.messages;
    }

    if (hasDraft) {
      return selected.messages.map((m) =>
        m.role === "ai_draft" ? { ...m, content: override, time: formatTime() } : m
      );
    }

    return [
      ...selected.messages,
      {
        id: `draft-${selected.id}`,
        role: "ai_draft" as const,
        content: override,
        time: formatTime(),
      },
    ];
  }, [selected, drafts]);

  const simulateIncoming = useCallback(async () => {
    setSimulating(true);
    setDraftError(null);
    try {
      await simulateIncomingMessage(selected?.id);
      refetch();
    } catch (err) {
      setDraftError(err instanceof Error ? err.message : "Simulation failed");
    } finally {
      setSimulating(false);
    }
  }, [selected?.id, refetch]);

  const generateDraft = useCallback(async () => {
    if (!selected) return;

    setGenerating(true);
    setDraftError(null);

    try {
      const result = await generateConversationDraft(selected.id);
      setDrafts((prev) => ({ ...prev, [selected.id]: result.draft }));
      setDraftMeta((prev) => ({
        ...prev,
        [selected.id]: { source: result.source, model: result.model },
      }));
    } catch (err) {
      setDraftError(err instanceof Error ? err.message : "Could not generate draft");
    } finally {
      setGenerating(false);
    }
  }, [selected]);

  const currentDraftMeta = selected ? draftMeta[selected.id] : undefined;
  const hasDraftBubble = displayMessages.some((m) => m.role === "ai_draft");

  return (
    <>
      <Header
        title="AI Chat Inbox"
        description="Unified inbox — AI drafts, classifies, and prioritizes every conversation"
        dataSource={source}
        loading={loading}
      />
      <div className="flex items-center justify-between border-b border-zinc-800/80 bg-zinc-950/50 px-4 py-2">
        <div className="flex items-center gap-2">
          <LiveIndicator status={liveStatus} />
          {liveNotice ? (
            <span className="text-[10px] text-violet-400">{liveNotice}</span>
          ) : null}
        </div>
        <Button
          variant="outline"
          size="sm"
          className="text-xs"
          onClick={simulateIncoming}
          disabled={simulating}
        >
          {simulating ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Radio className="h-3.5 w-3.5" />
          )}
          Simulate incoming
        </Button>
      </div>
      <div className="flex min-h-0 flex-1">
        <div className="flex w-80 shrink-0 flex-col border-r border-zinc-800/80">
          <div className="border-b border-zinc-800/80 px-3 py-2">
            <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-600">
              {conversations.filter((c) => c.unread).length} unread
            </p>
          </div>
          <ScrollArea className="flex-1">
            <div className="space-y-1 p-2">
              {conversations.map((conv) => (
                <button
                  key={conv.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(conv.id);
                    setDraftError(null);
                  }}
                  className={cn(
                    "w-full rounded-lg px-3 py-2.5 text-left transition-colors",
                    selectedId === conv.id
                      ? "bg-violet-600/15 ring-1 ring-violet-500/30"
                      : "hover:bg-zinc-900"
                  )}
                >
                  <div className="flex items-start gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="text-[10px]">
                        {initials(conv.customer === "Unknown" ? "?" : conv.customer)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className={cn(
                            "truncate text-sm font-medium",
                            conv.unread ? "text-zinc-100" : "text-zinc-400"
                          )}
                        >
                          {conv.customer}
                        </span>
                        <span className="shrink-0 text-[10px] text-zinc-600">
                          {conv.updated_at}
                        </span>
                      </div>
                      <ChannelBadge channel={conv.channel} className="mt-0.5" />
                      <p className="mt-1 line-clamp-2 text-xs text-zinc-500">{conv.preview}</p>
                      <div className="mt-1.5 flex items-center gap-1.5">
                        <LeadScore score={conv.lead_score} />
                        {conv.priority === "urgent" ? (
                          <Badge variant="danger" className="text-[10px]">
                            Urgent
                          </Badge>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </ScrollArea>
        </div>

        {selected ? (
          <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex items-center justify-between border-b border-zinc-800/80 px-5 py-3">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback>{initials(selected.customer)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium text-zinc-100">{selected.customer}</p>
                  {selected.company ? (
                    <p className="text-xs text-zinc-500">{selected.company}</p>
                  ) : null}
                </div>
                <Badge variant={categoryVariant(selected.category)}>
                  {selected.category.replace("_", " ")}
                </Badge>
                <ChannelBadge channel={selected.channel} />
              </div>
              <div className="flex items-center gap-2">
                <LeadScore score={selected.lead_score} size="lg" />
                <Button variant="secondary" size="sm">
                  <UserRound className="h-3.5 w-3.5" />
                  Take over
                </Button>
              </div>
            </div>

            <ScrollArea className="flex-1 px-5 py-4">
              <div className="mx-auto max-w-2xl space-y-4">
                {displayMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={cn(
                      "flex",
                      msg.role === "customer" ? "justify-start" : "justify-end"
                    )}
                  >
                    <div
                      className={cn(
                        "max-w-[85%] rounded-xl px-4 py-2.5 text-sm",
                        msg.role === "customer"
                          ? "bg-zinc-800 text-zinc-200"
                          : msg.role === "ai_draft"
                            ? "border border-violet-500/30 bg-violet-600/10 text-violet-100"
                            : "bg-zinc-700 text-zinc-100"
                      )}
                    >
                      {msg.role === "ai_draft" ? (
                        <div className="mb-1 flex flex-wrap items-center gap-2 text-[10px] font-medium text-violet-400">
                          <span className="flex items-center gap-1">
                            <Sparkles className="h-3 w-3" />
                            AI suggested reply
                          </span>
                          {currentDraftMeta ? (
                            <span
                              className={cn(
                                "rounded px-1 py-0.5",
                                currentDraftMeta.source === "openai"
                                  ? "bg-emerald-500/10 text-emerald-400"
                                  : "bg-zinc-800 text-zinc-500"
                              )}
                            >
                              {currentDraftMeta.source === "openai"
                                ? `GPT · ${currentDraftMeta.model ?? "OpenAI"}`
                                : "Simulated (add OPENAI_API_KEY)"}
                            </span>
                          ) : null}
                        </div>
                      ) : null}
                      {msg.content}
                      <p className="mt-1 text-[10px] opacity-60">{msg.time}</p>
                    </div>
                  </div>
                ))}

                {!hasDraftBubble && !generating && !drafts[selected.id] ? (
                  <p className="text-center text-xs text-zinc-600">
                    No AI draft yet — click Generate draft below.
                  </p>
                ) : null}
              </div>
            </ScrollArea>

            <Card className="m-4 mt-0 border-violet-500/20 bg-violet-600/5">
              <div className="flex gap-3 p-4">
                <Bot className="h-5 w-5 shrink-0 text-violet-400" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-violet-300">AI Summary</p>
                  <p className="mt-1 text-sm text-zinc-400">{selected.ai_summary}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Badge variant="default">
                      <Tag className="mr-1 h-3 w-3" />
                      Sentiment: {selected.sentiment}
                    </Badge>
                    <Badge variant="violet">
                      <MessageSquare className="mr-1 h-3 w-3" />
                      Auto-classified
                    </Badge>
                  </div>
                  {draftError ? (
                    <p className="mt-3 flex items-center gap-1.5 text-xs text-red-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {draftError}
                    </p>
                  ) : null}
                </div>
                <div className="flex shrink-0 flex-col gap-2">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={generateDraft}
                    disabled={generating}
                  >
                    {generating ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        Generating…
                      </>
                    ) : (
                      <>
                        <RefreshCw className="h-3.5 w-3.5" />
                        {hasDraftBubble || drafts[selected.id]
                          ? "Regenerate draft"
                          : "Generate draft"}
                      </>
                    )}
                  </Button>
                  <Button size="sm" disabled={!hasDraftBubble && !drafts[selected.id]}>
                    <Check className="h-3.5 w-3.5" />
                    Send AI reply
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        ) : null}
      </div>
    </>
  );
}
