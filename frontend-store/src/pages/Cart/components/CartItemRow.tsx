import { ImageOff } from "lucide-react";

import QuantityStepper from "@components/QuantityStepper";
import { formatToCurrency } from "@utils/currency";
import { formatIngredientChanges } from "@utils/ingredients";
import { formatSelectedOptions } from "@utils/options";

import type { CartItemResponse } from "../api/types/CartItemResponse";

interface CartItemRowProps {
  item: CartItemResponse;
  disabled: boolean;
  onChangeQuantity: (quantity: number) => void;
  onRemove: () => void;
}

export default function CartItemRow({
  item,
  disabled,
  onChangeQuantity,
  onRemove,
}: CartItemRowProps) {
  return (
    <li className="bg-paper shadow-card rounded-card flex gap-3 p-3">
      {item.urlImage ? (
        <img
          src={item.urlImage}
          alt={item.productName}
          loading="lazy"
          className="size-20 shrink-0 rounded-xl object-cover"
        />
      ) : (
        <span className="bg-muted text-text-disabled flex size-20 shrink-0 items-center justify-center rounded-xl">
          <ImageOff className="size-6" />
        </span>
      )}

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <h3
          title={item.productName}
          className="text-text-primary line-clamp-2 text-sm leading-tight font-bold"
        >
          {item.productName}
        </h3>
        {!item.isAvailable && (
          <span className="bg-text-disabled/20 text-text-secondary w-fit rounded-lg px-2 py-0.5 text-xs font-semibold">
            Indisponível no momento
          </span>
        )}
        {formatSelectedOptions(item.options).map((line) => (
          <p
            key={line}
            className="text-text-secondary line-clamp-2 text-xs font-medium"
          >
            {line}
          </p>
        ))}
        {formatIngredientChanges(item.ingredients).map((line) => (
          <p
            key={line}
            className="text-primary line-clamp-2 text-xs font-semibold"
          >
            {line}
          </p>
        ))}
        {item.note && (
          <p className="bg-accent/15 text-accent-dark line-clamp-2 w-fit rounded-lg px-2 py-0.5 text-xs font-medium">
            {item.note}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between gap-2 pt-1">
          <span className="text-text-primary text-base font-extrabold tabular-nums">
            R$ {formatToCurrency(item.subtotal)}
          </span>
          <QuantityStepper
            value={item.quantity}
            disabled={disabled}
            onChange={onChangeQuantity}
            onRemove={onRemove}
          />
        </div>
      </div>
    </li>
  );
}
