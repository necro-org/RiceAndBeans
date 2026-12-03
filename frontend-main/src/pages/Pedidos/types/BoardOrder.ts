import type { OrderResponse } from "@pages/Comandas/api/types/OrderResponse";

export interface BoardOrder extends OrderResponse {
  tabNumber: number;
  tableName?: string | null;
  customerName: string;
}
