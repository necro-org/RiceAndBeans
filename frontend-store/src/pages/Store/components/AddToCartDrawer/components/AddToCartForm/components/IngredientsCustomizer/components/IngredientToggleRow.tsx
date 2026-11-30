import { Check } from "lucide-react";

import type { StoreProductIngredientResponse } from "@pages/Store/api/types/StoreProductIngredientResponse";

interface IngredientToggleRowProps {
  ingredient: StoreProductIngredientResponse;
  isIncluded: boolean;
  onToggle: () => void;
}

export default function IngredientToggleRow({
  ingredient,
  isIncluded,
  onToggle,
}: IngredientToggleRowProps) {
  return (
    <label className="hover:bg-muted flex cursor-pointer items-center gap-3 px-4 py-3 transition">
      <input
        type="checkbox"
        checked={isIncluded}
        onChange={onToggle}
        className="peer sr-only"
      />
      <span
        aria-hidden
        className={`peer-focus-visible:ring-primary/30 flex size-5 shrink-0 items-center justify-center rounded-md border-2 transition peer-focus-visible:ring-4 ${
          isIncluded
            ? "border-primary bg-primary text-white"
            : "border-text-disabled bg-paper text-transparent"
        }`}
      >
        <Check className="size-3.5" strokeWidth={3} />
      </span>
      <span
        className={`flex-1 text-sm transition ${
          isIncluded
            ? "text-text-primary font-medium"
            : "text-text-disabled line-through"
        }`}
      >
        {ingredient.name}
      </span>
      {!isIncluded && (
        <span className="text-primary text-xs font-semibold">Retirado</span>
      )}
    </label>
  );
}
