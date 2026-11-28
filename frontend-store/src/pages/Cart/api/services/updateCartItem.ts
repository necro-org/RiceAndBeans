import api from "@libs/api";
import type { UpdateCartItemRequest } from "../types/UpdateCartItemRequest";

export async function updateCartItem(data: UpdateCartItemRequest) {
  await api.put("/cart/update-item", data);
}
