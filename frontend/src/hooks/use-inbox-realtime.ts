"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/auth-context";
import {
  isPusherConfigured,
  subscribeInbox,
  type InboxRealtimePayload,
} from "@/lib/echo";

export function useInboxRealtime(onEvent: (payload: InboxRealtimePayload) => void) {
  const { user } = useAuth();
  const [status, setStatus] = useState<"connected" | "disconnected" | "unavailable">(
    isPusherConfigured() ? "disconnected" : "unavailable"
  );

  useEffect(() => {
    if (!user) {
      return;
    }

    const unsubscribe = subscribeInbox(onEvent, setStatus);

    return unsubscribe;
  }, [user, onEvent]);

  return { status, enabled: isPusherConfigured() };
}
