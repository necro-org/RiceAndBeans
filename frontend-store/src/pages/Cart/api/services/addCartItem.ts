import api from "@libs/api";
import type { AddCartItemRequest } from "../types/AddCartItemRequest";

export async function addCartItem(data: AddCartItemRequest) {
  await api.post("/cart/add-item", data);
}
