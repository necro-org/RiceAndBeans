import { useQuery } from "@tanstack/react-query";

import { getOpenTabs } from "../api/services/getOpenTabs";
import { tabsKeys } from "./keys";

const refetchIntervalInMs = 10_000;

export function useOpenTabs() {
  return useQuery({
    queryKey: tabsKeys.open(),
    queryFn: getOpenTabs,
    refetchInterval: refetchIntervalInMs,
  });
}
