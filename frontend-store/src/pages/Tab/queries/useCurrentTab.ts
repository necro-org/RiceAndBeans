import { useQuery } from "@tanstack/react-query";

import { useTableSession } from "@hooks/useTableSession";

import { getCurrentTab } from "../api/services/getCurrentTab";
import { tabKeys } from "./keys";

const refetchIntervalInMs = 10_000;

export function useCurrentTab(customerId?: string) {
  const { tableId } = useTableSession();

  return useQuery({
    queryKey: tabKeys.currentAtTable(customerId ?? "", tableId),
    queryFn: () => getCurrentTab(customerId as string, tableId),
    enabled: !!customerId,
    refetchInterval: refetchIntervalInMs,
  });
}
