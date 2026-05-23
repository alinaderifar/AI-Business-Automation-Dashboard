import { authHeaders } from "@/lib/auth";
import type { Conversation, CustomerProfile, Integration, Workflow } from "./types";
import {
  conversations as mockConversations,
  customers as mockCustomers,
  integrations as mockIntegrations,
  leadVolume,
  sentimentData,
  stats,
  workflows as mockWorkflows,
} from "./mock-data";

export type DataSource = "api" | "mock";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1";

export interface OverviewData {
  stats: typeof stats;
  lead_volume: typeof leadVolume;
  sentiment: { name: string; value: number; fill?: string }[];
}

async function fetchJson<T>(path: string): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    cache: "no-store",
    headers: authHeaders(),
  });
  if (res.status === 401 || res.status === 403) {
    throw new Error(`API ${res.status}`);
  }
  if (!res.ok) {
    throw new Error(`API ${res.status}`);
  }
  return res.json() as Promise<T>;
}

function withSource<T>(data: T, source: DataSource) {
  return { data, source };
}

const sentimentFills: Record<string, string> = {
  Positive: "#22c55e",
  Neutral: "#71717a",
  Negative: "#ef4444",
};

export async function getOverview() {
  try {
    const raw = await fetchJson<{
      stats: { label: string; value: string | number; change: string; trend: string }[];
      lead_volume: typeof leadVolume;
      sentiment: { name: string; value: number }[];
    }>("/overview");

    const normalized: OverviewData = {
      stats: raw.stats.map((s) => ({
        label: s.label,
        value: String(s.value),
        change: s.change,
        trend: s.trend as "up" | "down",
      })),
      lead_volume: raw.lead_volume,
      sentiment: raw.sentiment.map((s) => ({
        ...s,
        fill: sentimentFills[s.name] ?? "#71717a",
      })),
    };

    return withSource(normalized, "api");
  } catch {
    return withSource(
      { stats, lead_volume: leadVolume, sentiment: sentimentData },
      "mock"
    );
  }
}

export async function getConversations() {
  try {
    const raw = await fetchJson<{ conversations: Conversation[] }>("/conversations");
    return withSource(raw.conversations, "api");
  } catch {
    return withSource(mockConversations, "mock");
  }
}

export async function getWorkflows() {
  try {
    const raw = await fetchJson<{ workflows: Workflow[] }>("/workflows");
    return withSource(raw.workflows, "api");
  } catch {
    return withSource(mockWorkflows, "mock");
  }
}

export async function getIntegrations() {
  try {
    const raw = await fetchJson<{ integrations: Integration[] }>("/integrations");
    return withSource(raw.integrations, "api");
  } catch {
    return withSource(mockIntegrations, "mock");
  }
}

export async function getCustomers() {
  try {
    const raw = await fetchJson<{ customers: CustomerProfile[] }>("/customers");
    return withSource(raw.customers, "api");
  } catch {
    return withSource(mockCustomers, "mock");
  }
}

export function getApiBaseUrl() {
  return API_BASE;
}

export type DraftSource = "openai" | "simulated";

export interface DraftReplyResponse {
  conversation_id: string;
  draft: string;
  source: DraftSource;
  model: string | null;
  generated_at: string;
}

export async function simulateIncomingMessage(
  conversationId?: string,
  content?: string
): Promise<{ conversation: Conversation }> {
  const res = await fetch(`${API_BASE}/inbox/simulate-incoming`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({
      conversation_id: conversationId,
      content,
    }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data?.message ?? "Simulation failed");
  }

  return data as { conversation: Conversation };
}

export async function generateConversationDraft(
  conversationId: string
): Promise<DraftReplyResponse> {
  const res = await fetch(`${API_BASE}/conversations/${conversationId}/draft`, {
    method: "POST",
    headers: authHeaders(),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data?.message ?? `Failed to generate draft (${res.status})`);
  }

  return data as DraftReplyResponse;
}
