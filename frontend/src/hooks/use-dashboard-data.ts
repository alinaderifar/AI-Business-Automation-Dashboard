"use client";

import { useCallback, useEffect, useState } from "react";
import type { DataSource, OverviewData } from "@/lib/api";
import {
  getConversations,
  getCustomers,
  getIntegrations,
  getOverview,
  getWorkflows,
} from "@/lib/api";
import type { Conversation, CustomerProfile, Integration, Workflow } from "@/lib/types";

type AsyncState<T> = {
  data: T;
  loading: boolean;
  source: DataSource;
  refetch: () => void;
};

function useFetch<T>(fetcher: () => Promise<{ data: T; source: DataSource }>, initial: T) {
  const [tick, setTick] = useState(0);
  const [state, setState] = useState<Omit<AsyncState<T>, "refetch">>({
    data: initial,
    loading: true,
    source: "mock",
  });

  const refetch = useCallback(() => {
    setTick((n) => n + 1);
  }, []);

  useEffect(() => {
    let cancelled = false;
    setState((prev) => ({ ...prev, loading: true }));

    fetcher().then((result) => {
      if (!cancelled) {
        setState({ data: result.data, loading: false, source: result.source });
      }
    });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tick]);

  return { ...state, refetch };
}

export function useOverview(initial: OverviewData) {
  return useFetch(getOverview, initial);
}

export function useConversations(initial: Conversation[]) {
  return useFetch(getConversations, initial);
}

export function useWorkflows(initial: Workflow[]) {
  return useFetch(getWorkflows, initial);
}

export function useIntegrations(initial: Integration[]) {
  return useFetch(getIntegrations, initial);
}

export function useCustomers(initial: CustomerProfile[]) {
  return useFetch(getCustomers, initial);
}
