import type { TabSummaryResponse } from "@pages/Comandas/api/types/TabSummaryResponse";

import type { TopProduct } from "../types/TopProduct";

export function getTopProducts(tabs: TabSummaryResponse[], limit: number) {
  const products = new Map<string, TopProduct>();

  tabs
    .flatMap((tab) => tab.orders)
    .filter((order) => order.status !== "Canceled")
    .flatMap((order) => order.items)
    .forEach((item) => {
      const current = products.get(item.productName) ?? {
        name: item.productName,
        quantity: 0,
        revenue: 0,
      };
      current.quantity += item.quantity;
      current.revenue += item.subtotal;
      products.set(item.productName, current);
    });

  return [...products.values()]
    .sort((a, b) => b.quantity - a.quantity || b.revenue - a.revenue)
    .slice(0, limit);
}
