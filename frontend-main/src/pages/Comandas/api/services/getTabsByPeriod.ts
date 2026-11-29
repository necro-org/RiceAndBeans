import api from "@libs/api";
import type { TabSummaryResponse } from "../types/TabSummaryResponse";
import type { TabsByPeriodRequest } from "../types/TabsByPeriodRequest";

export async function getTabsByPeriod(params: TabsByPeriodRequest) {
  const response = await api.get<TabSummaryResponse[]>("/tabs/list-by-period", {
    params,
  });
  return response.data;
}
