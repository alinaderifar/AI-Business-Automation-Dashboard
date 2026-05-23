"use client";

import { useEffect, useState } from "react";
import {
  Bot,
  Check,
  MessageSquare,
  Sparkles,
  Tag,
  UserRound,
} from "lucide-react";
import { Header } from "@/components/dashboard/header";
import { ChannelBadge } from "@/components/dashboard/channel-badge";
import { LeadScore } from "@/components/dashboard/lead-score";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useConversations } from "@/hooks/use-dashboard-data";
import { conversations as mockConversations } from "@/lib/mock-data";
import type { Conversation } from "@/lib/types";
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

export default function InboxPage() {
  const { data: conversations, loading, source } = useConversations(mockConversations);
  const [selectedId, setSelectedId] = useState(mockConversations[0]?.id ?? "");

  useEffect(() => {
    if (!conversations.length) return;
    const stillExists = conversations.some((c) => c.id === selectedId);
    if (!stillExists) {
      setSelectedId(conversations[0].id);
    }
  }, [conversations, selectedId]);

  const selected =
    conversations.find((c) => c.id === selectedId) ?? conversations[0];

  return (
    <>
      <Header
        title="AI Chat Inbox"
        description="Unified inbox — AI drafts, classifies, and prioritizes every conversation"
        dataSource={source}
        loading={loading}
      />
      <div className="flex min-h-0 flex-1">
        <div className="flex w-80 shrink-0 flex-col border-r border-zinc-800/80">
          <div className="border-b border-zinc-800/80 px-3 py-2">
            <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-600">
              {conversations.filter((c) => c.unread).length} unread
            </p>
          </div>
          <ScrollArea className="flex-1">
            <div className="p-2 space-y-1">
              {conversations.map((conv) => (
                <button
                  key={conv.id}
                  type="button"
                  onClick={() => setSelectedId(conv.id)}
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
                {selected.messages.map((msg) => (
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
                        <div className="mb-1 flex items-center gap-1 text-[10px] font-medium text-violet-400">
                          <Sparkles className="h-3 w-3" />
                          AI suggested reply
                        </div>
                      ) : null}
                      {msg.content}
                      <p className="mt-1 text-[10px] opacity-60">{msg.time}</p>
                    </div>
                  </div>
                ))}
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
                </div>
                <div className="flex shrink-0 flex-col gap-2">
                  <Button size="sm">
                    <Check className="h-3.5 w-3.5" />
                    Send AI reply
                  </Button>
                  <Button variant="outline" size="sm">
                    Edit draft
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
