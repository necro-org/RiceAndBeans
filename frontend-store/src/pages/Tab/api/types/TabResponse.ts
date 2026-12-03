import type { OrderResponse } from "./OrderResponse";

export interface TabResponse {
  id: string;
  number: number;
  tableName?: string | null;
  openedAt: string;
  total: number;
  orders: OrderResponse[];
}
