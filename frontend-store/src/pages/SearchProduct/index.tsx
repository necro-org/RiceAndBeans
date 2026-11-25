import { useState } from "react";
import { useParams } from "react-router";

import { useGoTo } from "@hooks/useGoTo";
import useDebounce from "@hooks/useDebounce";

import PageHeader from "@components/PageHeader";
import ProductCard from "@components/ProductCard";
import ProductCardSkeleton from "@components/ProductCardSkeleton";

import { useStoreData } from "@pages/Store/queries/useStoreData";
import type { GetStoreProductResponse } from "@pages/Store/api/types/GetStoreProductResponse";

import SearchField from "./components/SearchField";
import EmptySearch from "./components/EmptySearch";

interface CategoryWithProducts {
  category: string;
  products: GetStoreProductResponse[];
}

function groupByCategory(products: GetStoreProductResponse[]) {
  return Object.values(
    products.reduce<Record<string, CategoryWithProducts>>((acc, product) => {
      acc[product.categoryName] ??= {
        category: product.categoryName,
        products: [],
      };
      acc[product.categoryName].products.push(product);
      return acc;
    }, {}),
  );
}

export default function SearchProduct() {
  const [query, setQuery] = useState("");
  const queryDebounced = useDebounce(query, 500);

  const { goToStore } = useGoTo();

  const { companyPath = "", productName } = useParams<{
    companyPath: string;
    productName: string;
  }>();

  const { data, isLoading, isFetching } = useStoreData(companyPath);

  const products = data?.products ?? [];

  const productsFiltered = queryDebounced
    ? products.filter((product) =>
        product.name.toLowerCase().includes(queryDebounced.toLowerCase()),
      )
    : products;

  const categoriesWithProducts = groupByCategory(productsFiltered);

  return (
    <div className="bg-background flex h-full w-full flex-col">
      <PageHeader
        onBack={() => goToStore(companyPath, productName)}
        isFetching={isFetching}
      >
        {isLoading ? (
          <div className="h-11 animate-pulse rounded-full bg-stone-200" />
        ) : (
          <SearchField value={query} onChange={setQuery} />
        )}
      </PageHeader>

      <div className="scrollbar-hide flex-1 overflow-y-auto">
        {isLoading ? (
          <div className="flex flex-col gap-3 p-4">
            <div className="h-5 w-1/2 animate-pulse rounded-full bg-stone-200" />
            <div className="grid grid-cols-2 gap-3">
              {Array.from({ length: 4 }).map((_, index) => (
                <ProductCardSkeleton key={index} />
              ))}
            </div>
          </div>
        ) : productsFiltered.length === 0 ? (
          <EmptySearch />
        ) : (
          <div className="flex flex-col gap-6 p-4">
            {categoriesWithProducts.map((group) => (
              <section key={group.category} className="flex flex-col gap-3">
                <div className="flex items-baseline justify-between gap-2">
                  <h2
                    title={group.category}
                    className="text-text-primary line-clamp-1 text-base font-bold tracking-tight"
                  >
                    {group.category}
                  </h2>
                  <span className="text-text-secondary shrink-0 text-xs font-medium">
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
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
