"use client";

import { useEffect, useState } from "react";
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
};

function useFetch<T>(fetcher: () => Promise<{ data: T; source: DataSource }>, initial: T) {
  const [state, setState] = useState<AsyncState<T>>({
    data: initial,
    loading: true,
    source: "mock",
  });

  useEffect(() => {
    let cancelled = false;

    fetcher().then((result) => {
      if (!cancelled) {
        setState({ data: result.data, loading: false, source: result.source });
      }
    });

    return () => {
      cancelled = true;
    };
    // Each hook passes a stable module-level fetcher
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return state;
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
