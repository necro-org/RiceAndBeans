import type { TabSummaryResponse } from "../api/types/TabSummaryResponse";
import type { TabsSummary } from "../types/TabsSummary";

export function summarizeTabs(tabs: TabSummaryResponse[]): TabsSummary {
  const closedTabs = tabs.filter((tab) => tab.status === "Closed");
  const openTabs = tabs.filter((tab) => tab.status === "Open");
  const orders = tabs.flatMap((tab) => tab.orders);
  const canceledOrders = orders.filter((order) => order.status === "Canceled");
  const billedTabsCount = tabs.filter((tab) => tab.total > 0).length;

  const sumTotals = (items: { total: number }[]) =>
    items.reduce((total, item) => total + item.total, 0);

  const revenue = sumTotals(tabs);

  return {
    revenue,
    received: sumTotals(closedTabs),
    pending: sumTotals(openTabs),
    canceled: sumTotals(canceledOrders),
    averageTicket: billedTabsCount ? revenue / billedTabsCount : 0,
    tabsCount: tabs.length,
    openTabsCount: openTabs.length,
    closedTabsCount: closedTabs.length,
    ordersCount: orders.length - canceledOrders.length,
    canceledOrdersCount: canceledOrders.length,
  };
}
