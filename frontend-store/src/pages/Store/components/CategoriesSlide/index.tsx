import { ChevronDown, Search } from "lucide-react";

import type { ProductCategoryGroup } from "@pages/Store/types/ProductCategoryGroup";

import CategoryCard from "./components/CategoryCard";

interface CategoriesSlideProps {
  groups: ProductCategoryGroup[];
  onClickCategory: (category: string) => void;
  onClickSearch: () => void;
}

export default function CategoriesSlide({
  groups,
  onClickCategory,
  onClickSearch,
}: CategoriesSlideProps) {
  return (
    <section className="flex h-full w-full snap-start snap-always flex-col">
      <div className="flex flex-col gap-3 px-5 pt-5 pb-4">
        <div className="flex flex-col gap-1">
          <span className="text-secondary-dark text-xs font-bold tracking-[0.14em] uppercase">
            Cardápio
          </span>
          <h2 className="font-display text-text-primary text-2xl leading-tight font-extrabold tracking-tight">
            O que vai ser hoje?
          </h2>
        </div>

        <button
          type="button"
          onClick={onClickSearch}
          className="bg-paper border-divider text-text-secondary hover:border-primary/40 flex h-11 items-center gap-2.5 rounded-full border px-4 text-left text-sm font-medium transition"
        >
          <Search className="size-[18px]" />
          Buscar no cardápio
        </button>
      </div>

      <div className="scrollbar-hide min-h-0 flex-1 overflow-y-auto px-4 pb-2">
        <div className="grid grid-cols-2 gap-3">
          {groups.map((group, index) => (
            <CategoryCard
              key={group.category}
              name={group.category}
              productsCount={group.products.length}
              urlImage={
                group.products.find((product) => product.urlImage)?.urlImage
              }
              toneIndex={index}
              onClick={() => onClickCategory(group.category)}
            />
          ))}
        </div>
      </div>

      <div className="text-text-secondary flex flex-col items-center gap-0.5 py-2 text-xs font-medium">
        <span>Ou deslize para ver tudo</span>
        <ChevronDown className="text-primary size-5 animate-bounce" />
      </div>
    </section>
  );
}
