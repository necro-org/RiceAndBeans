import api from "@libs/api";
import type { CancelOrderRequest } from "../types/CancelOrderRequest";

export async function cancelOrder(data: CancelOrderRequest) {
  await api.patch("/orders/cancel", data);
}
