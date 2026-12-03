import { useMemo, useState } from "react";
import { useParams, useSearchParams } from "react-router";

import { useGoTo } from "@hooks/useGoTo";
import useDebounce from "@hooks/useDebounce";
import { searchCategoryParam } from "@libs/paths";
import { normalizeText } from "@utils/text";

import PageHeader from "@components/PageHeader";
import ProductCard from "@components/ProductCard";
import ProductCardSkeleton from "@components/ProductCardSkeleton";

import { useStoreData } from "@pages/Store/queries/useStoreData";
import { useAddToCartDrawer } from "@pages/Store/hooks/useAddToCartDrawer";
import { groupProductsByCategory } from "@pages/Store/utils/groupProductsByCategory";
import AddToCartDrawer from "@pages/Store/components/AddToCartDrawer";

import SearchField from "./components/SearchField";
import CategoryChips from "./components/CategoryChips";
import EmptySearch from "./components/EmptySearch";

export default function Search() {
  const [query, setQuery] = useState("");
  const queryDebounced = useDebounce(query, 300);

  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get(searchCategoryParam) ?? "";

  const { goToStore } = useGoTo();
  const addToCart = useAddToCartDrawer();

  const { companyPath = "", productName } = useParams<{
    companyPath: string;
    productName: string;
  }>();

  const { data, isLoading, isFetching } = useStoreData(companyPath);

  const allGroups = useMemo(
    () => groupProductsByCategory(data?.products ?? []),
    [data],
  );

  const normalizedQuery = normalizeText(queryDebounced);

  const filteredGroups = useMemo(
    () =>
      allGroups
        .filter(
          (group) => !selectedCategory || group.category === selectedCategory,
        )
        .map((group) => ({
          ...group,
          products: group.products.filter(
            (product) =>
              !normalizedQuery ||
              normalizeText(product.name).includes(normalizedQuery) ||
              normalizeText(product.description ?? "").includes(
                normalizedQuery,
              ),
          ),
        }))
        .filter((group) => group.products.length > 0),
    [allGroups, selectedCategory, normalizedQuery],
  );

  function changeCategory(category: string) {
    setSearchParams(
      (currentParams) => {
        const nextParams = new URLSearchParams(currentParams);
        if (category) nextParams.set(searchCategoryParam, category);
        else nextParams.delete(searchCategoryParam);
        return nextParams;
      },
      { replace: true },
    );
  }

  function clearFilters() {
    setQuery("");
    changeCategory("");
  }

  return (
    <div className="bg-background flex h-full w-full flex-col">
      <PageHeader
        onBack={() => goToStore(companyPath, productName)}
        isFetching={isFetching}
      >
        <SearchField value={query} onChange={setQuery} />
      </PageHeader>

      {!isLoading && allGroups.length > 1 && (
        <div className="border-divider shrink-0 border-b">
          <CategoryChips
            groups={allGroups}
            selected={selectedCategory}
            onChange={changeCategory}
          />
        </div>
      )}

      <div className="scrollbar-hide flex-1 overflow-y-auto">
        {isLoading ? (
          <div className="grid grid-cols-2 gap-3 p-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <ProductCardSkeleton key={index} />
            ))}
          </div>
        ) : filteredGroups.length === 0 ? (
          <EmptySearch
            query={queryDebounced.trim()}
            hasFilters={!!normalizedQuery || !!selectedCategory}
            onClear={clearFilters}
          />
        ) : (
          <div className="flex flex-col gap-7 p-4 pb-8">
            {filteredGroups.map((group) => (
              <section key={group.category} className="flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <h2
                    title={group.category}
                    className="font-display text-text-primary line-clamp-1 text-lg font-extrabold tracking-tight"
                  >
                    {group.category}
                  </h2>
                  <span className="bg-secondary/10 text-secondary-dark shrink-0 rounded-full px-2 py-0.5 text-xs font-bold tabular-nums">
                    {group.products.length}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {group.products.map((product) => (
                    <ProductCard
                      key={product.id}
                      name={product.name}
                      price={product.price}
                      urlImage={product.urlImage}
                      onClick={() => goToStore(companyPath, product.name)}
                      onClickAdd={() => addToCart.open(product)}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>

      <AddToCartDrawer
        isOpen={addToCart.isOpen}
        product={addToCart.product}
        formKey={addToCart.formKey}
        onChange={addToCart.setOpen}
      />
    </div>
  );
}
