import clsx from "clsx";
import { UtensilsCrossed } from "lucide-react";

interface CategoryCardProps {
  name: string;
  productsCount: number;
  urlImage?: string | null;
  toneIndex: number;
  onClick: () => void;
}

const fallbackTones = [
  "bg-primary/10 text-primary-dark",
  "bg-secondary/10 text-secondary-dark",
  "bg-accent/25 text-accent-dark",
];

export default function CategoryCard({
  name,
  productsCount,
  urlImage,
  toneIndex,
  onClick,
}: CategoryCardProps) {
  const countLabel = `${productsCount} ${productsCount === 1 ? "item" : "itens"}`;

  if (urlImage) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="group rounded-card shadow-card relative aspect-[4/3] overflow-hidden text-left transition active:scale-[0.98]"
      >
        <img
          src={urlImage}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        <span className="from-bean/85 via-bean/25 absolute inset-0 bg-linear-to-t to-transparent" />
        <span className="absolute inset-x-0 bottom-0 flex flex-col p-3 text-white">
          <span
            title={name}
            className="font-display line-clamp-2 text-base leading-tight font-extrabold"
          >
            {name}
          </span>
          <span className="text-xs font-medium text-white/80">
            {countLabel}
          </span>
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={clsx(
        "rounded-card relative flex aspect-[4/3] flex-col justify-between p-3 text-left transition active:scale-[0.98]",
        fallbackTones[toneIndex % fallbackTones.length],
      )}
    >
      <UtensilsCrossed className="size-6 opacity-70" />
      <span className="flex flex-col">
        <span
          title={name}
          className="font-display line-clamp-2 text-base leading-tight font-extrabold"
        >
          {name}
        </span>
        <span className="text-xs font-medium opacity-80">{countLabel}</span>
      </span>
    </button>
  );
}
