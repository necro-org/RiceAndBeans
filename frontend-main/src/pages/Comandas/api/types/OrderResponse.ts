import type { OrderItemResponse } from "./OrderItemResponse";
import type { OrderStatus } from "./OrderStatus";

export interface OrderResponse {
  id: string;
  status: OrderStatus;
  createdAt: string;
  total: number;
  items: OrderItemResponse[];
}
