import { useQuery } from "@tanstack/react-query";

import { getCurrentTab } from "../api/services/getCurrentTab";
import { tabKeys } from "./keys";

const refetchIntervalInMs = 10_000;

export function useCurrentTab(customerId?: string) {
  return useQuery({
    queryKey: tabKeys.current(customerId ?? ""),
    queryFn: () => getCurrentTab(customerId as string),
    enabled: !!customerId,
    refetchInterval: refetchIntervalInMs,
  });
}
