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
import { useAddToCartDrawer } from "./hooks/useAddToCartDrawer";
import { groupProductsByCategory } from "./utils/groupProductsByCategory";
import { canPlaceOrder } from "./utils/canPlaceOrder";

import AddToCartDrawer from "./components/AddToCartDrawer";
import CategoriesSlide from "./components/CategoriesSlide";
import FeedSkeleton from "./components/FeedSkeleton";
import ProductSlide from "./components/ProductSlide";
import StoreIntroSlide from "./components/StoreIntroSlide";
import StoreTopBar from "./components/StoreTopBar";

const introSlideIndex = 0;
const categoriesSlideIndex = 1;

export default function Store() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(introSlideIndex);
  const [openedIndex, setOpenedIndex] = useState<number | null>(null);

  const addToCart = useAddToCartDrawer();

  const { companyPath = "", productName } = useParams<{
    companyPath: string;
    productName: string;
  }>();

  const { goToStore, goToSearch } = useGoTo();

  const { data, isLoading, isFetching } = useStoreData(companyPath);

  const products = useMemo(() => data?.products ?? [], [data]);
  const categoryGroups = useMemo(
    () => groupProductsByCategory(products),
    [products],
  );

  const hasCategories = categoryGroups.length > 0;
  const firstProductSlideIndex = hasCategories
    ? categoriesSlideIndex + 1
    : introSlideIndex + 1;

  const slideNames = useMemo(
    () => [
      undefined,
      ...(hasCategories ? [undefined] : []),
      ...products.map((product) => product.name),
    ],
    [products, hasCategories],
  );

  const scrollToIndex = useCallback((index: number, isSmooth = true) => {
    const container = containerRef.current;
    if (!container) return;
    container.scrollTo({
      top: index * container.clientHeight,
      behavior: isSmooth ? "smooth" : "instant",
    });
  }, []);

  function scrollToCategory(category: string) {
    const productIndex = products.findIndex(
      (product) => product.categoryName === category,
    );
    if (productIndex < 0) return;
    scrollToIndex(firstProductSlideIndex + productIndex, false);
  }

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
    <div className="bg-background flex h-full flex-col">
      <StoreTopBar
        name={data?.name}
        urlImage={data?.urlImage}
        isFetching={isFetching}
        onClickTitle={() => scrollToIndex(introSlideIndex)}
        onClickCategories={() =>
          scrollToIndex(hasCategories ? categoriesSlideIndex : introSlideIndex)
        }
        onClickSearch={() => goToSearch(companyPath, productName)}
      />

      <div
        ref={containerRef}
        className="scrollbar-hide min-h-0 w-full flex-1 snap-y snap-mandatory overflow-y-auto"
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
                isOpen={data.isOpen}
                deliveryEnabled={data.deliveryEnabled}
                deliveryEstimate={data.deliveryEstimate}
                acceptedPaymentMethods={data.acceptedPaymentMethods}
                openingHours={data.openingHours}
                tableName={data.table?.name}
                onClickStart={() => scrollToIndex(categoriesSlideIndex)}
              />
            )}
            {hasCategories && (
              <CategoriesSlide
                groups={categoryGroups}
                onClickCategory={scrollToCategory}
                onClickSearch={() => goToSearch(companyPath)}
              />
            )}
            {products.map((product, index) => {
              const slideIndex = firstProductSlideIndex + index;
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
                  isStoreOpen={canPlaceOrder(data)}
                  onToggleOpen={() =>
                    setOpenedIndex(isOpen ? null : slideIndex)
                  }
                  onClickCategory={() =>
                    goToSearch(companyPath, product.name, product.categoryName)
                  }
                  onClickAdd={() => addToCart.open(product)}
                />
              );
            })}
          </>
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
