import { Box, Chip, Skeleton, Stack, Typography } from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";

import type { BoardOrder } from "@pages/Pedidos/types/BoardOrder";
import type { OrderColumnConfig } from "@pages/Pedidos/types/OrderColumnConfig";

import OrderCard from "./components/OrderCard";

interface OrderColumnProps {
  config: OrderColumnConfig;
  orders: BoardOrder[];
  loading: boolean;
  now: number;
}

export default function OrderColumn({
  config,
  orders,
  loading,
  now,
}: OrderColumnProps) {
  const theme = useTheme();
  const paletteColor = theme.palette[config.color];

  return (
    <Box
      component="section"
      aria-label={config.title}
      sx={{
        height: "100%",
        p: 1.5,
        borderRadius: "22px",
        backgroundColor: alpha(paletteColor.main, 0.06),
        border: `1px solid ${alpha(paletteColor.main, 0.14)}`,
      }}
    >
      <Stack
        direction="row"
        alignItems="center"
        gap={1.25}
        sx={{ px: 1, pt: 0.5, pb: 1.5 }}
      >
        <Box
          sx={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            flexShrink: 0,
            backgroundColor: paletteColor.main,
            boxShadow: `0 0 0 4px ${alpha(paletteColor.main, 0.2)}`,
          }}
        />
        <Stack sx={{ flex: 1, minWidth: 0 }}>
          <Typography variant="h6" sx={{ fontSize: 16, lineHeight: 1.3 }}>
            {config.title}
          </Typography>
          <Typography variant="caption" color="text.secondary" noWrap>
            {config.description}
          </Typography>
        </Stack>
        <Chip
          label={loading ? "–" : orders.length}
          size="small"
          sx={{
            minWidth: 32,
            color: paletteColor.dark,
            backgroundColor: alpha(paletteColor.main, 0.16),
          }}
        />
      </Stack>

      <Stack gap={1.5}>
        {loading ? (
          [0, 1].map((index) => (
            <Skeleton
              key={index}
              variant="rounded"
              height={150}
              sx={{ borderRadius: "18px" }}
            />
          ))
        ) : orders.length ? (
          orders.map((order) => (
            <OrderCard key={order.id} order={order} now={now} />
          ))
        ) : (
          <Box
            sx={{
              py: 4,
              px: 2,
              textAlign: "center",
              borderRadius: "18px",
              border: `1.5px dashed ${alpha(paletteColor.main, 0.3)}`,
            }}
          >
            <Typography variant="body2" color="text.secondary">
              {config.emptyText}
            </Typography>
          </Box>
        )}
      </Stack>
    </Box>
  );
}
