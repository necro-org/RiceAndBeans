import type { CartItemOptionResponse } from "./CartItemOptionResponse";
import type { CartItemIngredientResponse } from "./CartItemIngredientResponse";

export interface CartItemResponse {
  id: string;
  productId: string;
  productName: string;
  unitPrice: number;
  urlImage?: string | null;
  quantity: number;
  note?: string | null;
  ingredients: CartItemIngredientResponse[];
  options: CartItemOptionResponse[];
  isAvailable: boolean;
  subtotal: number;
}
