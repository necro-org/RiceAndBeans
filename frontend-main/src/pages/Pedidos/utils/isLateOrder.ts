import type { OrderResponse } from "@pages/Comandas/api/types/OrderResponse";
import { isActiveOrder } from "@pages/Comandas/utils/isActiveOrder";

const lateAfterMinutes = 15;

export function isLateOrder(order: OrderResponse, now: number) {
  const elapsedMinutes = (now - new Date(order.createdAt).getTime()) / 60_000;
  return isActiveOrder(order) && elapsedMinutes >= lateAfterMinutes;
}
