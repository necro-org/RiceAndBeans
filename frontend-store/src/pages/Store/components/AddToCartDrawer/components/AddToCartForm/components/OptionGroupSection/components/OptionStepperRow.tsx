import QuantityStepper from "@components/QuantityStepper";
import { formatToCurrency } from "@utils/currency";

import type { StoreOptionResponse } from "@pages/Store/api/types/StoreOptionResponse";

interface OptionStepperRowProps {
  option: StoreOptionResponse;
  quantity: number;
  max: number;
  disabled?: boolean;
  onChange: (quantity: number) => void;
}

export default function OptionStepperRow({
  option,
  quantity,
  max,
  disabled,
  onChange,
}: OptionStepperRowProps) {
  return (
    <div className="flex items-center gap-3 px-4 py-2">
      <div className="flex min-w-0 flex-1 flex-col">
        <span
          className={`text-text-primary text-sm ${
            quantity > 0 ? "font-semibold" : ""
          }`}
        >
          {option.name}
        </span>
        {option.price > 0 && (
          <span className="text-text-secondary text-xs font-semibold tabular-nums">
            + R$ {formatToCurrency(option.price)}
          </span>
        )}
      </div>
      <QuantityStepper
        value={quantity}
        min={0}
        max={max}
        disabled={disabled}
        onChange={onChange}
      />
    </div>
  );
}
