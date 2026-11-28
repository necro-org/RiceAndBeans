import api from "@libs/api";
import type { RemoveCartItemRequest } from "../types/RemoveCartItemRequest";

export async function removeCartItem(data: RemoveCartItemRequest) {
  await api.delete("/cart/remove-item", { data });
}
