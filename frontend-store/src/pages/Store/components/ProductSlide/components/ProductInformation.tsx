import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";

import { primaryButtonClassName } from "@libs/styles";
import { formatToCurrency } from "@utils/currency";

interface ProductInformationProps {
  title: string;
  description: string;
  price: number;
  isOpen: boolean;
  isStoreOpen: boolean;
  canExpand: boolean;
  onToggleOpen: () => void;
  onClickAdd: () => void;
  clampedRef: React.RefObject<HTMLParagraphElement | null>;
  fullRef: React.RefObject<HTMLParagraphElement | null>;
}

const lineClamp = "line-clamp-2";

export default function ProductInformation({
  title,
  description,
  price,
  isOpen,
  isStoreOpen,
  canExpand,
  onToggleOpen,
  onClickAdd,
  clampedRef,
  fullRef,
}: ProductInformationProps) {
  return (
    <div className="flex shrink-0 flex-col gap-3 px-2">
      <div className="flex flex-col gap-1.5">
        <h3
          title={title}
          className="font-display text-text-primary line-clamp-2 text-2xl leading-tight font-extrabold tracking-tight"
        >
          {title}
        </h3>

        {description && (
          <div
            className="text-text-secondary relative text-sm leading-relaxed"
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
                  isOpen ? "scrollbar-hide max-h-[30dvh] overflow-y-auto" : ""
                }
              >
                <p className={isOpen ? "" : lineClamp}>{description}</p>
              </motion.div>
            </AnimatePresence>

            {canExpand && (
              <span className="text-primary mt-0.5 inline-block text-xs font-bold">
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

      <div className="flex items-center justify-between gap-4">
        <div className="text-text-primary flex items-baseline gap-1">
          <span className="text-primary text-sm font-bold">R$</span>
          <span className="text-3xl font-extrabold tracking-tight tabular-nums">
            {formatToCurrency(price)}
          </span>
        </div>

        <button
          type="button"
          onClick={onClickAdd}
          disabled={!isStoreOpen}
          className={`${primaryButtonClassName} flex shrink-0 items-center gap-1.5 px-6 text-base`}
        >
          {isStoreOpen ? (
            <>
              <Plus strokeWidth={2.75} className="size-5" />
              Adicionar
            </>
          ) : (
            "Loja fechada"
          )}
        </button>
      </div>
    </div>
  );
}
