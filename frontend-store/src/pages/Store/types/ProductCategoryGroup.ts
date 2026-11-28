import type { GetStoreProductResponse } from "../api/types/GetStoreProductResponse";

export interface ProductCategoryGroup {
  category: string;
  products: GetStoreProductResponse[];
}
