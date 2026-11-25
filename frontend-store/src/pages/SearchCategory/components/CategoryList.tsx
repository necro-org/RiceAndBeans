import clsx from "clsx";
import { Check } from "lucide-react";

import type { GetStoreProductResponse } from "@pages/Store/api/types/GetStoreProductResponse";

interface CategoryData {
  category: string;
  quantity: number;
}

interface CategoryListProps {
  products: GetStoreProductResponse[];
  categoryCurrent: string;
  onChangeCategory: (category: string | null) => void;
}

function countByCategory(products: GetStoreProductResponse[]) {
  return Object.values(
    products.reduce<Record<string, CategoryData>>((acc, product) => {
      acc[product.categoryName] ??= {
        category: product.categoryName,
        quantity: 0,
      };
      acc[product.categoryName].quantity++;
      return acc;
    }, {}),
  );
}

export default function CategoryList({
  products,
  categoryCurrent,
  onChangeCategory,
}: CategoryListProps) {
  const categories = countByCategory(products);

  return (
    <div className="flex h-full flex-col px-4 pb-6">
      <h2 className="text-text-primary mb-3 px-2 text-lg font-bold tracking-tight">
        Categorias
      </h2>
      <ul className="flex flex-col gap-1">
        {categories.map((item) => {
          const isSelected = item.category === categoryCurrent;

          return (
            <li key={item.category}>
              <button
                type="button"
                className={clsx(
                  "flex w-full items-center justify-between gap-3 rounded-xl px-3 py-3 text-left text-sm transition",
                  isSelected
                    ? "bg-primary/10 text-primary font-semibold"
                    : "text-text-primary font-medium hover:bg-stone-100",
                )}
                onClick={() =>
                  onChangeCategory(isSelected ? null : item.category)
                }
              >
                <span title={item.category} className="line-clamp-1">
                  {item.category}
                </span>
                <span className="flex shrink-0 items-center gap-2">
                  <span
                    className={clsx(
                      "rounded-full px-2 py-0.5 text-xs font-semibold",
                      isSelected
                        ? "bg-primary text-white"
                        : "text-text-secondary bg-stone-100",
                    )}
                  >
                    {item.quantity}
                  </span>
                  {isSelected && <Check className="size-4" />}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
