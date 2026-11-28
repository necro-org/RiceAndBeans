import type { CartItemResponse } from "./CartItemResponse";

export interface CartResponse {
  items: CartItemResponse[];
  total: number;
}
