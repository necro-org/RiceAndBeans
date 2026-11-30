import QuantityStepper from "@components/QuantityStepper";

import type { StoreProductIngredientResponse } from "@pages/Store/api/types/StoreProductIngredientResponse";

interface IngredientStepperRowProps {
  ingredient: StoreProductIngredientResponse;
  quantity: number;
  disabled?: boolean;
  onChange: (quantity: number) => void;
}

export default function IngredientStepperRow({
  ingredient,
  quantity,
  disabled,
  onChange,
}: IngredientStepperRowProps) {
  const isRemoved = quantity === 0;
  const isReduced = quantity > 0 && quantity < ingredient.quantity;

  return (
    <div className="flex items-center gap-3 px-4 py-2">
      <div className="flex min-w-0 flex-1 flex-col">
        <span
          className={`text-sm transition ${
            isRemoved
              ? "text-text-disabled line-through"
              : "text-text-primary font-medium"
          }`}
        >
          {ingredient.name}
        </span>
        <span className="text-text-secondary text-xs">
          {isRemoved
            ? "Retirado"
            : isReduced
              ? `${quantity} de ${ingredient.quantity}`
              : `Acompanha ${ingredient.quantity}`}
        </span>
      </div>
      <QuantityStepper
        value={quantity}
        min={0}
        max={ingredient.quantity}
        disabled={disabled}
        onChange={onChange}
      />
    </div>
  );
}
