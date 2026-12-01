import { Box, Stack, Typography } from "@mui/material";

import {
  formatCurrency,
  formatIngredientChanges,
  formatSelectedOptions,
  formatTime,
} from "@utils/index";
import type { OrderResponse } from "@pages/Comandas/api/types/OrderResponse";

import OrderStatusChip from "./components/OrderStatusChip";

interface TabOrderProps {
  order: OrderResponse;
  position: number;
}

export default function TabOrder({ order, position }: TabOrderProps) {
  const isCanceled = order.status === "Canceled";

  return (
    <Box
      sx={{
        p: 2,
        borderRadius: "16px",
        border: 1,
        borderColor: "divider",
        backgroundColor: isCanceled ? "transparent" : "background.paper",
        opacity: isCanceled ? 0.65 : 1,
      }}
    >
      <Stack direction="row" alignItems="center" gap={1} sx={{ mb: 1.5 }}>
        <Typography variant="subtitle2" sx={{ flex: 1 }}>
          Pedido {position}
          <Typography
            component="span"
            variant="caption"
            color="text.secondary"
            sx={{ ml: 1 }}
          >
            às {formatTime(order.createdAt)}
          </Typography>
        </Typography>
        <OrderStatusChip status={order.status} />
      </Stack>

      <Stack component="ul" gap={0.75} sx={{ m: 0, p: 0, listStyle: "none" }}>
        {order.items.map((item) => (
          <Box component="li" key={item.id}>
            <Stack direction="row" gap={1} alignItems="baseline">
              <Typography
                variant="body2"
                fontWeight={700}
                sx={{ minWidth: 26 }}
              >
                {item.quantity}×
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  flex: 1,
                  textDecoration: isCanceled ? "line-through" : "none",
                }}
              >
                {item.productName}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {formatCurrency(item.subtotal)}
              </Typography>
            </Stack>
            {formatSelectedOptions(item.options).map((line) => (
              <Typography
                key={line}
                variant="caption"
                color="text.secondary"
                component="p"
                sx={{ ml: "34px" }}
              >
                {line}
              </Typography>
            ))}
            {formatIngredientChanges(item.ingredients).map((line) => (
              <Typography
                key={line}
                variant="caption"
                color="text.secondary"
                component="p"
                sx={{ ml: "34px" }}
              >
                {line}
              </Typography>
            ))}
            {item.note ? (
              <Typography
                variant="caption"
                color="text.secondary"
                component="p"
                sx={{ ml: "34px", fontStyle: "italic" }}
              >
                {item.note}
              </Typography>
            ) : null}
          </Box>
        ))}
      </Stack>
    </Box>
  );
}
