import type { OptionGroupResponse } from "@pages/Adicionais/api/types/OptionGroupResponse";
import type { ProductIngredientResponse } from "./ProductIngredientResponse";

export interface GetProductResponse {
  id: string;
  name: string;
  description?: string | null;
  urlImage?: string | null;
  price: number;
  categoryId?: string | null;
  ingredients: ProductIngredientResponse[];
  optionGroups: OptionGroupResponse[];
}
