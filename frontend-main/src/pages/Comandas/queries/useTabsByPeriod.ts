import { useQuery } from "@tanstack/react-query";

import type { TabsByPeriodRequest } from "../api/types/TabsByPeriodRequest";
import { getTabsByPeriod } from "../api/services/getTabsByPeriod";
import { tabsKeys } from "./keys";

const refetchIntervalInMs = 10_000;

export function useTabsByPeriod({ startDate, endDate }: TabsByPeriodRequest) {
  return useQuery({
    queryKey: tabsKeys.period(startDate, endDate),
    queryFn: () => getTabsByPeriod({ startDate, endDate }),
    refetchInterval: () =>
      new Date(endDate).getTime() > Date.now() ? refetchIntervalInMs : false,
  });
}
