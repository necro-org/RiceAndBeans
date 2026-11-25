import { ImageOff } from "lucide-react";

import { formatToCurrency } from "@utils/currency";

interface ProductCardProps {
  name: string;
  price: number;
  urlImage?: string | null;
  onClick: () => void;
}

export default function ProductCard({
  name,
  price,
  urlImage,
  onClick,
}: ProductCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group rounded-card border-divider bg-paper shadow-card hover:shadow-card-hover flex flex-col overflow-hidden border text-left transition duration-200 hover:-translate-y-0.5"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-stone-100">
        {urlImage ? (
          <img
            alt={name}
            src={urlImage}
            loading="lazy"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-stone-300">
            <ImageOff className="size-10" />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between gap-1 p-3">
        <span
          title={name}
          className="text-text-primary line-clamp-2 text-sm leading-snug font-semibold"
        >
          {name}
        </span>
        <span className="text-primary flex items-baseline gap-0.5 font-bold">
          <span className="text-xs">R$</span>
          <span className="text-base tracking-tight">
            {formatToCurrency(price)}
          </span>
        </span>
      </div>
    </button>
  );
}
