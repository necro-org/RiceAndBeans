import { ImageOff, Plus } from "lucide-react";

import { formatToCurrency } from "@utils/currency";

interface ProductCardProps {
  name: string;
  price: number;
  urlImage?: string | null;
  onClick: () => void;
  onClickAdd: () => void;
}

export default function ProductCard({
  name,
  price,
  urlImage,
  onClick,
  onClickAdd,
}: ProductCardProps) {
  return (
    <div className="group rounded-card bg-paper shadow-card hover:shadow-card-hover relative flex flex-col overflow-hidden transition duration-200 hover:-translate-y-0.5">
      <button
        type="button"
        onClick={onClick}
        className="flex flex-1 flex-col text-left"
      >
        <div className="bg-muted relative aspect-square w-full overflow-hidden">
          {urlImage ? (
            <img
              alt={name}
              src={urlImage}
              loading="lazy"
              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="text-text-disabled flex h-full w-full items-center justify-center">
              <ImageOff className="size-10" />
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col justify-between gap-2 p-3 pr-12">
          <span
            title={name}
            className="text-text-primary line-clamp-2 text-sm leading-snug font-semibold"
          >
            {name}
          </span>
          <span className="text-text-primary flex items-baseline gap-0.5 font-extrabold">
            <span className="text-primary text-xs">R$</span>
            <span className="text-base tracking-tight tabular-nums">
              {formatToCurrency(price)}
            </span>
          </span>
        </div>
      </button>

      <button
        type="button"
        aria-label={`Adicionar ${name} ao carrinho`}
        onClick={onClickAdd}
        className="bg-primary hover:bg-primary-dark shadow-floating absolute right-2.5 bottom-2.5 flex size-9 items-center justify-center rounded-full text-white transition active:scale-95"
      >
        <Plus strokeWidth={2.75} className="size-4" />
      </button>
    </div>
  );
}
