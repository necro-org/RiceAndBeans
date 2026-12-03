import type { OpenTabResponse } from "@pages/Comandas/api/types/OpenTabResponse";

import type { BoardOrder } from "../types/BoardOrder";

export function toBoardOrders(tabs: OpenTabResponse[]): BoardOrder[] {
  return tabs
    .flatMap((tab) =>
      tab.orders.map((order) => ({
        ...order,
        tabNumber: tab.number,
        tableName: tab.tableName,
        customerName: tab.customerName,
      })),
    )
    .sort(
      (a, b) =>
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    );
}
