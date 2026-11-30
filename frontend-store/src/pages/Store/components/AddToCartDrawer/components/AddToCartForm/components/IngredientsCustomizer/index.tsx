import type { StoreProductIngredientResponse } from "@pages/Store/api/types/StoreProductIngredientResponse";

import IngredientStepperRow from "./components/IngredientStepperRow";
import IngredientToggleRow from "./components/IngredientToggleRow";

interface IngredientsCustomizerProps {
  ingredients: StoreProductIngredientResponse[];
  quantities: Record<string, number>;
  disabled?: boolean;
  onChange: (ingredientId: string, quantity: number) => void;
}

export default function IngredientsCustomizer({
  ingredients,
  quantities,
  disabled,
  onChange,
}: IngredientsCustomizerProps) {
  return (
    <fieldset className="flex flex-col gap-2" disabled={disabled}>
      <legend className="mb-1.5 flex w-full items-baseline justify-between gap-2">
        <span className="text-text-primary text-sm font-semibold">
          Composição
        </span>
        <span className="text-text-secondary text-xs">
          Ajuste ou retire o que quiser
        </span>
      </legend>
      <ul className="border-divider bg-paper divide-divider divide-y overflow-hidden rounded-2xl border">
        {ingredients.map((ingredient) => {
          const quantity = quantities[ingredient.id] ?? ingredient.quantity;

          return (
            <li key={ingredient.id}>
              {ingredient.quantity > 1 ? (
                <IngredientStepperRow
                  ingredient={ingredient}
                  quantity={quantity}
                  disabled={disabled}
                  onChange={(value) => onChange(ingredient.id, value)}
                />
              ) : (
                <IngredientToggleRow
                  ingredient={ingredient}
                  isIncluded={quantity > 0}
                  onToggle={() => onChange(ingredient.id, quantity > 0 ? 0 : 1)}
                />
              )}
            </li>
          );
        })}
      </ul>
    </fieldset>
  );
}
