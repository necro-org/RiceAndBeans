import { useEffect, useRef, useState } from "react";
import { ImageOff, Tag } from "lucide-react";

import ProductInformation from "./components/ProductInformation";

interface ProductSlideProps {
  name: string;
  description?: string | null;
  urlImage?: string | null;
  categoryName: string;
  price: number;
  isOpen: boolean;
  isStoreOpen: boolean;
  onToggleOpen: () => void;
  onClickCategory: () => void;
  onClickAdd: () => void;
}

export default function ProductSlide({
  name,
  description,
  urlImage,
  categoryName,
  price,
  isOpen,
  isStoreOpen,
  onToggleOpen,
  onClickCategory,
  onClickAdd,
}: ProductSlideProps) {
  const [isOverflowing, setOverflowing] = useState(false);

  const clampedRef = useRef<HTMLParagraphElement>(null);
  const fullRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const clamped = clampedRef.current;
    const full = fullRef.current;
    if (!clamped || !full) return;

    const observer = new ResizeObserver(() => {
      setOverflowing(full.offsetHeight > clamped.offsetHeight);
    });
    observer.observe(full);

    return () => observer.disconnect();
  }, [description]);

  function handleToggleOpen() {
    if (isOverflowing) onToggleOpen();
  }

  return (
    <section className="flex h-full w-full snap-start snap-always flex-col gap-4 px-3 pt-3 pb-4">
      <div className="bg-muted relative flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-[28px]">
        {urlImage ? (
          <>
            <img
              src={urlImage}
              alt=""
              aria-hidden
              className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl"
            />
            <img
              src={urlImage}
              alt={name}
              loading="lazy"
              className="relative h-full w-full object-contain"
            />
          </>
        ) : (
          <ImageOff className="text-text-disabled size-16" />
        )}

        <button
          type="button"
          title={categoryName}
          onClick={onClickCategory}
          className="bg-paper/90 text-text-primary hover:bg-paper absolute top-3 left-3 flex max-w-[70%] items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold shadow-sm backdrop-blur-md transition"
        >
          <Tag className="text-secondary size-3.5 shrink-0" />
          <span className="line-clamp-1">{categoryName}</span>
        </button>
      </div>

      <ProductInformation
        title={name}
        description={description || ""}
        price={price}
        isOpen={isOpen}
        isStoreOpen={isStoreOpen}
        canExpand={isOverflowing}
        onToggleOpen={handleToggleOpen}
        onClickAdd={onClickAdd}
        clampedRef={clampedRef}
        fullRef={fullRef}
      />
    </section>
  );
}
