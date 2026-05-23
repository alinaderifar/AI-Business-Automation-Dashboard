"use client";

import Echo from "laravel-echo";
import Pusher from "pusher-js";
import { authHeaders, getStoredToken } from "@/lib/auth";

export type InboxRealtimePayload = {
  type: string;
  conversation: import("@/lib/types").Conversation;
  message?: string | null;
  timestamp?: string;
};

declare global {
  interface Window {
    Pusher: typeof Pusher;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    Echo?: Echo<any>;
  }
}

export function isPusherConfigured(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_PUSHER_APP_KEY);
}

function apiOrigin(): string {
  const base = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1";
  return base.replace(/\/api\/v1\/?$/, "");
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getEcho(): Echo<any> | null {
  if (typeof window === "undefined" || !isPusherConfigured()) {
    return null;
  }

  if (window.Echo) {
    return window.Echo;
  }

  window.Pusher = Pusher;

  window.Echo = new Echo({
    broadcaster: "pusher",
    key: process.env.NEXT_PUBLIC_PUSHER_APP_KEY,
    cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER ?? "mt1",
    forceTLS: true,
    authEndpoint: `${apiOrigin()}/broadcasting/auth`,
    auth: {
      headers: authHeaders() as Record<string, string>,
    },
  });

  return window.Echo;
}

export function disconnectEcho(): void {
  if (window.Echo) {
    window.Echo.disconnect();
    window.Echo = undefined;
  }
}

export function subscribeInbox(
  onEvent: (payload: InboxRealtimePayload) => void,
  onStatus?: (status: "connected" | "disconnected" | "unavailable") => void
): () => void {
  const echo = getEcho();
  if (!echo || !getStoredToken()) {
    onStatus?.("unavailable");
    return () => {};
  }

  const channel = echo.private("opsai.inbox");

  channel.listen(".inbox.updated", (payload: InboxRealtimePayload) => {
    onEvent(payload);
  });

  channel.subscribed(() => onStatus?.("connected"));

  return () => {
    channel.stopListening(".inbox.updated");
    echo.leave("opsai.inbox");
  };
}
