import { beforeEach, describe, expect, it, vi } from "vitest";
import { setStoredToken } from "./auth";
import {
  generateConversationDraft,
  getConversations,
  getOverview,
  simulateIncomingMessage,
} from "./api";

describe("api", () => {
  beforeEach(() => {
    setStoredToken("test-token");
    vi.restoreAllMocks();
  });

  it("getOverview returns api data when successful", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          stats: [{ label: "Active conversations", value: "10", change: "+1", trend: "up" }],
          lead_volume: [{ day: "Mon", leads: 5, qualified: 3 }],
          sentiment: [{ name: "Positive", value: 80 }],
        }),
      })
    );

    const result = await getOverview();
    expect(result.source).toBe("api");
    expect(result.data.stats[0].value).toBe("10");
  });

  it("getOverview falls back to mock on failure", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));

    const result = await getOverview();
    expect(result.source).toBe("mock");
    expect(result.data.stats.length).toBeGreaterThan(0);
  });

  it("getConversations returns api list", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          conversations: [
            {
              id: "1",
              customer: "Test",
              company: null,
              channel: "website",
              preview: "Hi",
              sentiment: "positive",
              priority: "high",
              category: "sales",
              lead_score: 80,
              unread: true,
              updated_at: "1m ago",
              ai_summary: "Summary",
              messages: [],
            },
          ],
        }),
      })
    );

    const result = await getConversations();
    expect(result.source).toBe("api");
    expect(result.data).toHaveLength(1);
  });

  it("generateConversationDraft posts to draft endpoint", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          conversation_id: "1",
          draft: "Thanks for reaching out!",
          source: "simulated",
          model: null,
          generated_at: new Date().toISOString(),
        }),
      })
    );

    const result = await generateConversationDraft("1");
    expect(result.draft).toContain("Thanks");
    expect(fetch).toHaveBeenCalledWith(
      expect.stringContaining("/conversations/1/draft"),
      expect.objectContaining({ method: "POST" })
    );
  });

  it("simulateIncomingMessage posts payload", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          conversation: { id: "2", customer: "James", messages: [] },
        }),
      })
    );

    const result = await simulateIncomingMessage("2", "Hello");
    expect(result.conversation.id).toBe("2");
  });
});
