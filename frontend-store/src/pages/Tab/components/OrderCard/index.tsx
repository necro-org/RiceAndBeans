import clsx from "clsx";

import { formatToCurrency } from "@utils/currency";
import { formatToTime } from "@utils/date";
import { formatIngredientChanges } from "@utils/ingredients";
import { formatSelectedOptions } from "@utils/options";

import type { OrderResponse } from "@pages/Tab/api/types/OrderResponse";

import OrderProgress from "./components/OrderProgress";
import OrderStatusBadge from "./components/OrderStatusBadge";

interface OrderCardProps {
  order: OrderResponse;
  index: number;
  isCanceling: boolean;
  onCancel: () => void;
}

export default function OrderCard({
  order,
  index,
  isCanceling,
  onCancel,
}: OrderCardProps) {
  const isCanceled = order.status === "Canceled";

  return (
    <li
      className={clsx(
        "bg-paper shadow-card rounded-card flex flex-col gap-4 p-4",
        isCanceled && "opacity-70",
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-col">
          <span className="font-display text-text-primary text-base font-extrabold">
            Pedido {index}
          </span>
          <span className="text-text-secondary text-xs">
            Enviado às {formatToTime(order.createdAt)}
          </span>
        </div>
        <OrderStatusBadge status={order.status} />
      </div>

      {order.status !== "Canceled" && <OrderProgress status={order.status} />}

      <ul className="border-divider flex flex-col gap-2.5 border-t border-dashed pt-3">
        {order.items.map((item) => (
          <li key={item.id} className="flex justify-between gap-3 text-sm">
            <div className="flex min-w-0 gap-2">
              <span className="bg-muted text-text-primary flex h-6 min-w-6 shrink-0 items-center justify-center rounded-md px-1 text-xs font-bold tabular-nums">
                {item.quantity}x
              </span>
              <div className="flex min-w-0 flex-col">
                <span
                  className={clsx(
                    "text-text-primary font-medium",
                    isCanceled && "line-through",
                  )}
                >
                  {item.productName}
                </span>
                {formatSelectedOptions(item.options).map((line) => (
                  <span
                    key={line}
                    className="text-text-secondary text-xs font-medium"
                  >
                    {line}
                  </span>
                ))}
                {formatIngredientChanges(item.ingredients).map((line) => (
                  <span
                    key={line}
                    className="text-primary text-xs font-semibold"
                  >
                    {line}
                  </span>
                ))}
                {item.note && (
                  <span className="text-accent-dark text-xs font-medium">
                    {item.note}
                  </span>
                )}
              </div>
            </div>
            <span className="text-text-secondary shrink-0 tabular-nums">
              R$ {formatToCurrency(item.subtotal)}
            </span>
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-between gap-2">
        {order.status === "Pending" ? (
          <button
            type="button"
            disabled={isCanceling}
            onClick={onCancel}
            className="text-primary hover:bg-primary/10 -ml-2 rounded-full px-2 py-1 text-sm font-semibold transition disabled:opacity-50"
          >
            {isCanceling ? "Cancelando..." : "Cancelar pedido"}
          </button>
        ) : (
          <span />
        )}
        <span
          className={clsx(
            "text-text-primary text-base font-extrabold tabular-nums",
            isCanceled && "line-through",
          )}
        >
          R$ {formatToCurrency(order.total)}
        </span>
      </div>
    </li>
  );
}
