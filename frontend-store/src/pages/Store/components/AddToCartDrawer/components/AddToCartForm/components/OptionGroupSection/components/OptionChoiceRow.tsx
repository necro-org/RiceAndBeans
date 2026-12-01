import { Check } from "lucide-react";

import { formatToCurrency } from "@utils/currency";

import type { StoreOptionResponse } from "@pages/Store/api/types/StoreOptionResponse";

interface OptionChoiceRowProps {
  option: StoreOptionResponse;
  shape: "round" | "square";
  isSelected: boolean;
  isBlocked: boolean;
  onToggle: () => void;
}

export default function OptionChoiceRow({
  option,
  shape,
  isSelected,
  isBlocked,
  onToggle,
}: OptionChoiceRowProps) {
  return (
    <label
      className={`flex items-center gap-3 px-4 py-3 transition ${
        isBlocked
          ? "cursor-not-allowed opacity-50"
          : "hover:bg-muted cursor-pointer"
      }`}
    >
      <input
        type="checkbox"
        checked={isSelected}
        disabled={isBlocked}
        onChange={onToggle}
        className="peer sr-only"
      />
      <span
        aria-hidden
        className={`peer-focus-visible:ring-primary/30 flex size-5 shrink-0 items-center justify-center border-2 transition peer-focus-visible:ring-4 ${
          shape === "round" ? "rounded-full" : "rounded-md"
        } ${
          isSelected
            ? "border-primary bg-primary text-white"
            : "border-text-disabled bg-paper text-transparent"
        }`}
      >
        <Check className="size-3.5" strokeWidth={3} />
      </span>
      <span
        className={`flex-1 text-sm ${
          isSelected ? "text-text-primary font-semibold" : "text-text-primary"
        }`}
      >
        {option.name}
      </span>
      {option.price > 0 && (
        <span className="text-text-secondary text-xs font-semibold tabular-nums">
          + R$ {formatToCurrency(option.price)}
        </span>
      )}
    </label>
  );
}
