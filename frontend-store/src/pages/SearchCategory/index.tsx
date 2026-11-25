import { useState } from "react";
import { useParams, useSearchParams } from "react-router";
import { ChevronDown, LayoutGrid } from "lucide-react";

import { useGoTo } from "@hooks/useGoTo";

import Drawer from "@components/Drawer";
import PageHeader from "@components/PageHeader";
import ProductCard from "@components/ProductCard";
import ProductCardSkeleton from "@components/ProductCardSkeleton";

import { useStoreData } from "@pages/Store/queries/useStoreData";

import CategoryList from "./components/CategoryList";

const paramQueryFieldCategory = "query";

export default function SearchCategory() {
  const [isOpenDrawer, setOpenDrawer] = useState(false);

  const { companyPath = "", productName } = useParams<{
    companyPath: string;
    productName: string;
  }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const { goToStore } = useGoTo();

  const queryCategory = searchParams.get(paramQueryFieldCategory);

  const { data, isLoading, isFetching } = useStoreData(companyPath);

  const products = data?.products ?? [];

  const productsFiltered = queryCategory
    ? products.filter((product) => product.categoryName === queryCategory)
    : products;

  return (
    <div className="bg-background flex h-full w-full flex-col">
      <PageHeader
        onBack={() => goToStore(companyPath, productName)}
        isFetching={isFetching}
      >
        {isLoading ? (
          <div className="h-11 animate-pulse rounded-full bg-stone-200" />
        ) : (
          <button
            type="button"
            className="hover:bg-paper hover:ring-divider flex h-11 w-full items-center gap-2.5 rounded-full bg-stone-100 px-3.5 text-left ring-1 ring-transparent transition"
            onClick={() => setOpenDrawer(true)}
          >
            <LayoutGrid className="text-text-secondary size-[18px] shrink-0" />
            <span className="text-text-primary flex-1 truncate text-sm font-medium">
              {queryCategory || "Todas as categorias"}
            </span>
            <ChevronDown
              aria-hidden="true"
              className="text-text-secondary size-[18px] shrink-0"
            />
          </button>
        )}
      </PageHeader>

      <div className="scrollbar-hide flex-1 overflow-y-auto p-4">
        <div className="grid grid-cols-2 gap-3">
          {isLoading
            ? Array.from({ length: 4 }).map((_, index) => (
                <ProductCardSkeleton key={index} />
              ))
            : productsFiltered.map((product) => (
                <ProductCard
                  key={product.id}
                  name={product.name}
                  price={product.price}
                  urlImage={product.urlImage}
                  onClick={() => goToStore(companyPath, product.name)}
                />
              ))}
        </div>
      </div>

      <Drawer isOpen={isOpenDrawer} onChange={setOpenDrawer}>
        <CategoryList
          products={products}
          categoryCurrent={queryCategory || ""}
          onChangeCategory={(category) => {
            setSearchParams({ [paramQueryFieldCategory]: category || "" });
            setOpenDrawer(false);
          }}
        />
      </Drawer>
    </div>
  );
}
