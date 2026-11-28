import type { OrderResponse } from "./OrderResponse";

export interface TabResponse {
  id: string;
  number: number;
  openedAt: string;
  total: number;
  orders: OrderResponse[];
}
