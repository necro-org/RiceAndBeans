import { AnimatePresence, motion } from "framer-motion";
import { Tag } from "lucide-react";

import { formatToCurrency } from "@utils/currency";

interface ProductInformationProps {
  title: string;
  description: string;
  categoryName: string;
  price: number;
  isOpen: boolean;
  canExpand: boolean;
  onToggleOpen: () => void;
  onClickCategory: () => void;
  clampedRef: React.RefObject<HTMLParagraphElement | null>;
  fullRef: React.RefObject<HTMLParagraphElement | null>;
}

const lineClamp = "line-clamp-2";

export default function ProductInformation({
  title,
  description,
  categoryName,
  price,
  isOpen,
  canExpand,
  onToggleOpen,
  onClickCategory,
  clampedRef,
  fullRef,
}: ProductInformationProps) {
  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        title={categoryName}
        className="flex w-fit max-w-full items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/20 backdrop-blur-md transition hover:bg-white/25"
        onClick={onClickCategory}
      >
        <Tag className="size-3.5 shrink-0" />
        <span className="line-clamp-1">{categoryName}</span>
      </button>

      <h3
        title={title}
        className="line-clamp-2 text-xl leading-tight font-bold tracking-tight text-white drop-shadow-(--drop-shadow-outline)"
      >
        {title}
      </h3>

      <div className="flex items-baseline gap-1 text-white">
        <span className="text-secondary-light text-sm font-bold">R$</span>
        <span className="text-3xl font-extrabold tracking-tight tabular-nums">
          {formatToCurrency(price)}
        </span>
      </div>

      {description && (
        <div
          className="relative text-sm leading-relaxed text-white/80"
          onClick={onToggleOpen}
        >
          <AnimatePresence initial={false}>
            <motion.div
              key={isOpen ? "expanded" : "clamped"}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className={
                isOpen ? "scrollbar-hide max-h-[40dvh] overflow-y-auto" : ""
              }
            >
              <p className={isOpen ? "" : lineClamp}>{description}</p>
            </motion.div>
          </AnimatePresence>

          {canExpand && (
            <span className="mt-1 inline-block text-xs font-semibold text-white">
              {isOpen ? "ver menos" : "ver mais"}
            </span>
          )}

          <div
            aria-hidden
            className="pointer-events-none invisible absolute inset-x-0 top-0"
          >
            <p ref={clampedRef} className={lineClamp}>
              {description}
            </p>
            <p ref={fullRef}>{description}</p>
          </div>
        </div>
      )}
    </div>
  );
}
