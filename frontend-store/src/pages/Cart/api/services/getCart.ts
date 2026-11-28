import api from "@libs/api";
import type { CartResponse } from "../types/CartResponse";

export async function getCart(customerId: string) {
  const response = await api.get<CartResponse>("/cart/get", {
    params: { customerId },
  });
  return response.data;
}
