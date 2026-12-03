import type { OrderResponse } from "./OrderResponse";

export interface OpenTabResponse {
  id: string;
  number: number;
  tableName?: string | null;
  customerName: string;
  customerPhone?: string | null;
  openedAt: string;
  total: number;
  orders: OrderResponse[];
}
