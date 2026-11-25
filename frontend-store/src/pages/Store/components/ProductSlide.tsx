import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { ImageOff, Plus } from "lucide-react";

import ProductInformation from "./ProductInformation";

interface ProductSlideProps {
  name: string;
  description?: string | null;
  urlImage?: string | null;
  categoryName: string;
  price: number;
  isOpen: boolean;
  onToggleOpen: () => void;
  onClickCategory: () => void;
}

export default function ProductSlide({
  name,
  description,
  urlImage,
  categoryName,
  price,
  isOpen,
  onToggleOpen,
  onClickCategory,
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
    <section className="bg-feed relative flex h-full w-full snap-start snap-always items-center justify-center overflow-hidden">
      {urlImage ? (
        <>
          <img
            src={urlImage}
            alt=""
            aria-hidden
            className="absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-2xl"
          />
          <img
            src={urlImage}
            alt={name}
            loading="lazy"
            className="relative max-h-full max-w-full object-contain"
          />
        </>
      ) : (
        <ImageOff className="size-24 text-white/20" />
      )}

      <div className="bg-feed-overlay pointer-events-none absolute inset-0" />

      <div
        className={clsx(
          "absolute inset-0 bg-black/50 transition-opacity duration-300",
          isOpen ? "opacity-100" : "opacity-0",
        )}
        onClick={() => {
          if (isOpen) handleToggleOpen();
        }}
      />

      <div className="absolute inset-x-0 bottom-0 p-4 pb-5">
        <div className="flex items-end justify-between gap-4">
          <div className="min-w-0 flex-1">
            <ProductInformation
              title={name}
              description={description || ""}
              categoryName={categoryName}
              price={price}
              isOpen={isOpen}
              canExpand={isOverflowing}
              onToggleOpen={handleToggleOpen}
              onClickCategory={onClickCategory}
              clampedRef={clampedRef}
              fullRef={fullRef}
            />
          </div>

          <div className="flex shrink-0 flex-col items-center gap-4 pb-1">
            <button type="button" aria-label="Adicionar" className="relative">
              {urlImage ? (
                <img
                  src={urlImage}
                  alt={name}
                  className="size-12 rounded-full object-cover ring-2 ring-white/80"
                />
              ) : (
                <span className="flex size-12 items-center justify-center rounded-full bg-white/10 text-white ring-2 ring-white/30 backdrop-blur-md">
                  <ImageOff className="size-5" />
                </span>
              )}
              <span className="bg-primary ring-feed absolute -bottom-2 left-1/2 flex size-5 -translate-x-1/2 items-center justify-center rounded-full text-white ring-2">
                <Plus strokeWidth={3.5} className="size-3" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
