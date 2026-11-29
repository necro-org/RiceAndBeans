import type { OrderResponse } from "../api/types/OrderResponse";

export function isActiveOrder(order: OrderResponse) {
  return order.status === "Pending" || order.status === "InPreparation";
}
