import type { TabSummaryResponse } from "@pages/Comandas/api/types/TabSummaryResponse";

export function sumRevenueUntil(tabs: TabSummaryResponse[], limit: number) {
  return tabs
    .flatMap((tab) => tab.orders)
    .filter(
      (order) =>
        order.status !== "Canceled" &&
        new Date(order.createdAt).getTime() <= limit,
    )
    .reduce((total, order) => total + order.total, 0);
}
