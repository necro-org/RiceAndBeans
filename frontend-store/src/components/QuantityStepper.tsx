import { Minus, Plus, Trash2 } from "lucide-react";

interface QuantityStepperProps {
  value: number;
  min?: number;
  max?: number;
  disabled?: boolean;
  onChange: (value: number) => void;
  onRemove?: () => void;
}

const stepButtonBase =
  "flex size-9 items-center justify-center rounded-full transition disabled:opacity-40";

const stepButton = `${stepButtonBase} text-text-primary hover:bg-paper`;

const removeButton = `${stepButtonBase} text-primary hover:bg-paper`;

const increaseButton = `${stepButtonBase} bg-primary text-white hover:bg-primary-dark`;

export default function QuantityStepper({
  value,
  min = 1,
  max = 99,
  disabled = false,
  onChange,
  onRemove,
}: QuantityStepperProps) {
  const canRemove = !!onRemove && value <= min;

  return (
    <div className="bg-muted flex items-center gap-1 rounded-full p-0.5">
      {canRemove ? (
        <button
          type="button"
          aria-label="Remover"
          disabled={disabled}
          className={removeButton}
          onClick={onRemove}
        >
          <Trash2 className="size-4" />
        </button>
      ) : (
        <button
          type="button"
          aria-label="Diminuir"
          disabled={disabled || value <= min}
          className={stepButton}
          onClick={() => onChange(value - 1)}
        >
          <Minus className="size-4" />
        </button>
      )}

      <span className="text-text-primary min-w-6 text-center text-sm font-bold tabular-nums">
        {value}
      </span>

      <button
        type="button"
        aria-label="Aumentar"
        disabled={disabled || value >= max}
        className={increaseButton}
        onClick={() => onChange(value + 1)}
      >
        <Plus className="size-4" />
      </button>
    </div>
  );
}
