import { Check } from "lucide-react";

import { formatSelectionHint } from "@utils/options";

import type { StoreOptionGroupResponse } from "@pages/Store/api/types/StoreOptionGroupResponse";

import OptionChoiceRow from "./components/OptionChoiceRow";
import OptionStepperRow from "./components/OptionStepperRow";

interface OptionGroupSectionProps {
  optionGroup: StoreOptionGroupResponse;
  quantities: Record<string, number>;
  disabled?: boolean;
  onChange: (updates: Record<string, number>) => void;
}

export default function OptionGroupSection({
  optionGroup,
  quantities,
  disabled,
  onChange,
}: OptionGroupSectionProps) {
  const selectedTotal = optionGroup.options.reduce(
    (sum, option) => sum + (quantities[option.id] ?? 0),
    0,
  );
  const isRequired = optionGroup.minSelections > 0;
  const isSatisfied = selectedTotal >= optionGroup.minSelections;
  const isSingleChoice = optionGroup.maxSelections === 1;
  const remaining = optionGroup.maxSelections - selectedTotal;

  function toggleSingle(optionId: string, isSelected: boolean) {
    if (isSelected) {
      if (!isRequired) onChange({ [optionId]: 0 });
      return;
    }

    onChange(
      Object.fromEntries(
        optionGroup.options.map((option) => [
          option.id,
          option.id === optionId ? 1 : 0,
        ]),
      ),
    );
  }

  return (
    <fieldset className="flex flex-col gap-2" disabled={disabled}>
      <legend className="mb-1.5 flex w-full items-center justify-between gap-2">
        <span className="flex flex-col">
          <span className="text-text-primary text-sm font-semibold">
            {optionGroup.name}
          </span>
          <span className="text-text-secondary text-xs">
            {formatSelectionHint(optionGroup)}
          </span>
        </span>
        {isRequired ? (
          <span
            className={`flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
              isSatisfied
                ? "bg-secondary/10 text-secondary-dark"
                : "bg-primary text-white"
            }`}
          >
            {isSatisfied && <Check className="size-3.5" strokeWidth={3} />}
            Obrigatório
          </span>
        ) : (
          <span className="bg-muted text-text-secondary shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold">
            Opcional
          </span>
        )}
      </legend>
      <ul className="border-divider bg-paper divide-divider divide-y overflow-hidden rounded-2xl border">
        {optionGroup.options.map((option) => {
          const quantity = quantities[option.id] ?? 0;

          return (
            <li key={option.id}>
              {isSingleChoice || option.maxQuantity === 1 ? (
                <OptionChoiceRow
                  option={option}
                  shape={isSingleChoice ? "round" : "square"}
                  isSelected={quantity > 0}
                  isBlocked={
                    quantity === 0 && remaining <= 0 && !isSingleChoice
                  }
                  onToggle={() =>
                    isSingleChoice
                      ? toggleSingle(option.id, quantity > 0)
                      : onChange({ [option.id]: quantity > 0 ? 0 : 1 })
                  }
                />
              ) : (
                <OptionStepperRow
                  option={option}
                  quantity={quantity}
                  max={Math.min(option.maxQuantity, quantity + remaining)}
                  disabled={disabled}
                  onChange={(value) => onChange({ [option.id]: value })}
                />
              )}
            </li>
          );
        })}
      </ul>
    </fieldset>
  );
}
