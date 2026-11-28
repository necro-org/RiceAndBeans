import clsx from "clsx";

import type { OrderStatus } from "@pages/Tab/api/types/OrderStatus";

interface OrderStatusBadgeProps {
  status: OrderStatus;
}

const statusLabels: Record<OrderStatus, string> = {
  Pending: "Recebido",
  InPreparation: "Em preparo",
  Delivered: "Entregue",
  Canceled: "Cancelado",
};

const statusStyles: Record<OrderStatus, string> = {
  Pending: "bg-accent/20 text-accent-dark",
  InPreparation: "bg-primary/10 text-primary-dark",
  Delivered: "bg-secondary/10 text-secondary-dark",
  Canceled: "bg-muted text-text-secondary",
};

export default function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold",
        statusStyles[status],
      )}
    >
      {status === "InPreparation" && (
        <span className="size-1.5 animate-pulse rounded-full bg-current" />
      )}
      {statusLabels[status]}
    </span>
  );
}
