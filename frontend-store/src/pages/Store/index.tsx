import {
  useCallback,
  useEffect,
  useEffectEvent,
  useMemo,
  useRef,
  useState,
} from "react";
import { useParams } from "react-router";

import { useGoTo } from "@hooks/useGoTo";

import { useStoreData } from "./queries/useStoreData";

import FeedSkeleton from "./components/FeedSkeleton";
import ProductSlide from "./components/ProductSlide";
import StoreIntroSlide from "./components/StoreIntroSlide";
import StoreTopBar from "./components/StoreTopBar";

export default function Store() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [openedIndex, setOpenedIndex] = useState<number | null>(null);

  const { companyPath = "", productName } = useParams<{
    companyPath: string;
    productName: string;
  }>();

  const { goToStore, goToSearchProduct, goToSearchCategory } = useGoTo();

  const { data, isLoading, isFetching } = useStoreData(companyPath);

  const products = useMemo(() => data?.products ?? [], [data]);
  const slideNames = useMemo(
    () => [undefined, ...products.map((product) => product.name)],
    [products],
  );

  const scrollToIndex = useCallback((index: number, isSmooth = true) => {
    const container = containerRef.current;
    if (!container) return;
    container.scrollTo({
      top: index * container.clientHeight,
      behavior: isSmooth ? "smooth" : "instant",
    });
  }, []);

  const handleScrollEnd = useEffectEvent(() => {
    const container = containerRef.current;
    if (!container) return;
    const newIndex = Math.round(container.scrollTop / container.clientHeight);
    if (newIndex === currentIndex) return;
    setCurrentIndex(newIndex);
    goToStore(companyPath, slideNames[newIndex]);
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const listener = () => handleScrollEnd();
    container.addEventListener("scrollend", listener);
    return () => container.removeEventListener("scrollend", listener);
  }, []);

  useEffect(() => {
    if (!productName) return;
    const index = slideNames.indexOf(productName);
    if (index > 0) scrollToIndex(index, false);
  }, [productName, slideNames, scrollToIndex]);

  return (
    <div className="bg-feed relative flex h-full justify-center">
      <div
        ref={containerRef}
        className="scrollbar-hide h-full w-full snap-y snap-mandatory overflow-y-auto"
      >
        {isLoading ? (
          <FeedSkeleton />
        ) : (
          <>
            {data && (
              <StoreIntroSlide
                name={data.name}
                description={data.description}
                urlImage={data.urlImage}
                productsCount={products.length}
              />
            )}
            {products.map((product, index) => {
              const slideIndex = index + 1;
              const isOpen =
                openedIndex === slideIndex && currentIndex === slideIndex;

              return (
                <ProductSlide
                  key={product.id}
                  name={product.name}
                  description={product.description}
                  urlImage={product.urlImage}
                  categoryName={product.categoryName}
                  price={product.price}
                  isOpen={isOpen}
                  onToggleOpen={() =>
                    setOpenedIndex(isOpen ? null : slideIndex)
                  }
                  onClickCategory={() =>
                    goToSearchCategory(
                      companyPath,
                      product.name,
                      product.categoryName,
                    )
                  }
                />
              );
            })}
          </>
        )}
      </div>

      <StoreTopBar
        name={data?.name}
        urlImage={data?.urlImage}
        isFetching={isFetching}
        onClickTitle={() => {
          scrollToIndex(0);
          goToStore(companyPath);
        }}
        onClickCategories={() => goToSearchCategory(companyPath, productName)}
        onClickSearch={() => goToSearchProduct(companyPath, productName)}
      />
    </div>
  );
}
