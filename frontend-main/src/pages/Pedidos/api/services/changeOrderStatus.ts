import api from "@libs/api";
import type { ChangeOrderStatusRequest } from "../types/ChangeOrderStatusRequest";

export async function changeOrderStatus(data: ChangeOrderStatusRequest) {
  await api.patch("/orders/change-status", data);
}
