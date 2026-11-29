import type { OrderResponse } from "./OrderResponse";

export interface OpenTabResponse {
  id: string;
  number: number;
  customerName: string;
  customerPhone?: string | null;
  openedAt: string;
  total: number;
  orders: OrderResponse[];
}
