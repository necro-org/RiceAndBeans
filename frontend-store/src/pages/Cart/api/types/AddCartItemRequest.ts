import type { AddCartItemOptionRequest } from "./AddCartItemOptionRequest";
import type { AddCartItemIngredientRequest } from "./AddCartItemIngredientRequest";

export interface AddCartItemRequest {
  customerId: string;
  productId: string;
  quantity: number;
  note?: string | null;
  ingredients: AddCartItemIngredientRequest[];
  options: AddCartItemOptionRequest[];
  tableId?: string | null;
}
