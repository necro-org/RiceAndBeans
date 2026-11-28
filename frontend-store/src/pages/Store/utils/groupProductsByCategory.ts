import type { GetStoreProductResponse } from "../api/types/GetStoreProductResponse";
import type { ProductCategoryGroup } from "../types/ProductCategoryGroup";

export function groupProductsByCategory(
  products: GetStoreProductResponse[],
): ProductCategoryGroup[] {
  const groups = new Map<string, ProductCategoryGroup>();

  for (const product of products) {
    const group = groups.get(product.categoryName);
    if (group) {
      group.products.push(product);
    } else {
      groups.set(product.categoryName, {
        category: product.categoryName,
        products: [product],
      });
    }
  }

  return [...groups.values()];
}
