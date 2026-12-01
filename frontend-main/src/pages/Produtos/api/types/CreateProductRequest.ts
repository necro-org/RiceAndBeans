import type { ProductIngredientRequest } from "./ProductIngredientRequest";

export interface CreateProductRequest {
  categoryId?: string | null;
  name: string;
  description?: string | null;
  price: number;
  ingredients: ProductIngredientRequest[];
  optionGroupIds: string[];
}
