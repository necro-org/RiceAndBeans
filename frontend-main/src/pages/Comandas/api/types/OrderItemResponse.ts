import type { OrderItemOptionResponse } from "./OrderItemOptionResponse";
import type { OrderItemIngredientResponse } from "./OrderItemIngredientResponse";

export interface OrderItemResponse {
  id: string;
  productName: string;
  unitPrice: number;
  quantity: number;
  note?: string | null;
  ingredients: OrderItemIngredientResponse[];
  options: OrderItemOptionResponse[];
  subtotal: number;
}
