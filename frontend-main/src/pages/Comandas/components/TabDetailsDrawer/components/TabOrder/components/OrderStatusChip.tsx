import { Chip } from "@mui/material";

import type { OrderStatus } from "@pages/Comandas/api/types/OrderStatus";

const statusLabels: Record<OrderStatus, string> = {
  Pending: "Recebido",
  InPreparation: "Em preparo",
  Delivered: "Entregue",
  Canceled: "Cancelado",
};

const statusColors: Record<
  OrderStatus,
  "warning" | "primary" | "success" | "default"
> = {
  Pending: "warning",
  InPreparation: "primary",
  Delivered: "success",
  Canceled: "default",
};

interface OrderStatusChipProps {
  status: OrderStatus;
}

export default function OrderStatusChip({ status }: OrderStatusChipProps) {
  return (
    <Chip
      size="small"
      variant={
        status === "Delivered" || status === "Canceled" ? "outlined" : "filled"
      }
      color={statusColors[status]}
      label={statusLabels[status]}
    />
  );
}
