import type { OrderStatus } from "@pages/Comandas/api/types/OrderStatus";

export interface OrderColumnConfig {
  status: OrderStatus;
  title: string;
  description: string;
  emptyText: string;
  color: "primary" | "secondary" | "warning";
}
