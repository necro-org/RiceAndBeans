import type { StoreOptionGroupResponse } from "./StoreOptionGroupResponse";
import type { StoreProductIngredientResponse } from "./StoreProductIngredientResponse";

export interface GetStoreProductResponse {
  id: string;
  name: string;
  description?: string | null;
  urlImage?: string | null;
  price: number;
  categoryName: string;
  ingredients: StoreProductIngredientResponse[];
  optionGroups: StoreOptionGroupResponse[];
}
