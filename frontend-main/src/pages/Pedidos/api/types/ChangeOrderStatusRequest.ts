import type { OrderStatus } from "@pages/Comandas/api/types/OrderStatus";

export interface ChangeOrderStatusRequest {
  orderId: string;
  status: OrderStatus;
}
