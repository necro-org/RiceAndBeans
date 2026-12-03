import {
  Box,
  Button,
  Card,
  Chip,
  Divider,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import SoupKitchenRoundedIcon from "@mui/icons-material/SoupKitchenRounded";

import { confirmAction } from "@libs/alert";
import {
  formatCurrency,
  formatElapsed,
  formatIngredientChanges,
  formatSelectedOptions,
  formatTime,
  formatTableName,
} from "@utils/index";
import { useChangeOrderStatus } from "@pages/Pedidos/mutations/useChangeOrderStatus";
import type { BoardOrder } from "@pages/Pedidos/types/BoardOrder";
import { isLateOrder } from "@pages/Pedidos/utils/isLateOrder";

interface OrderCardProps {
  order: BoardOrder;
  now: number;
}

export default function OrderCard({ order, now }: OrderCardProps) {
  const theme = useTheme();
  const { mutateAsync, isPending } = useChangeOrderStatus();

  const isNew = order.status === "Pending";
  const isActive = isNew || order.status === "InPreparation";
  const isLate = isLateOrder(order, now);

  async function handleAdvance() {
    await mutateAsync({
      orderId: order.id,
      status: isNew ? "InPreparation" : "Delivered",
    });
  }

  function handleCancel() {
    confirmAction(
      async () => await mutateAsync({ orderId: order.id, status: "Canceled" }),
      {
        title: `Cancelar o pedido da comanda #${order.tabNumber}?`,
        text: "O cliente verá o pedido como cancelado e ele deixa de contar no total da comanda",
        confirmButtonText: "Cancelar pedido",
        danger: true,
      },
    );
  }

  return (
    <Card
      sx={{
        borderColor: isLate ? alpha(theme.palette.error.main, 0.45) : undefined,
      }}
    >
      <Stack gap={1.5} sx={{ p: 2 }}>
        <Stack direction="row" alignItems="center" gap={1}>
          <Chip
            label={`#${order.tabNumber}`}
            size="small"
            sx={{
              color: "primary.dark",
              backgroundColor: alpha(theme.palette.primary.main, 0.1),
            }}
          />
          {order.tableName ? (
            <Chip
              label={formatTableName(order.tableName)}
              size="small"
              color="secondary"
              variant="outlined"
              sx={{ maxWidth: 120 }}
            />
          ) : null}
          <Typography variant="subtitle2" noWrap sx={{ flex: 1, minWidth: 0 }}>
            {order.customerName}
          </Typography>
          <Tooltip title={`Pedido às ${formatTime(order.createdAt)}`}>
            <Stack
              direction="row"
              alignItems="center"
              gap={0.5}
              sx={{
                flexShrink: 0,
                color: isLate ? "error.main" : "text.secondary",
              }}
            >
              <AccessTimeRoundedIcon sx={{ fontSize: 16 }} />
              <Typography variant="caption" fontWeight={700}>
                {isActive
                  ? formatElapsed(order.createdAt, now)
                  : formatTime(order.createdAt)}
              </Typography>
            </Stack>
          </Tooltip>
        </Stack>

        <Stack component="ul" gap={1} sx={{ m: 0, p: 0, listStyle: "none" }}>
          {order.items.map((item) => (
            <Box component="li" key={item.id}>
              <Stack direction="row" gap={1} alignItems="baseline">
                <Typography
                  variant="body2"
                  fontWeight={800}
                  color="primary.main"
                  sx={{ minWidth: 28 }}
                >
                  {item.quantity}×
                </Typography>
                <Typography variant="body2" fontWeight={600} sx={{ flex: 1 }}>
                  {item.productName}
                </Typography>
              </Stack>
              {formatSelectedOptions(item.options).map((line) => (
                <Typography
                  key={line}
                  variant="caption"
                  component="p"
                  fontWeight={600}
                  color="text.primary"
                  sx={{ ml: "36px", mt: 0.25 }}
                >
                  {line}
                </Typography>
              ))}
              {formatIngredientChanges(item.ingredients).map((line) => (
                <Typography
                  key={line}
                  variant="caption"
                  component="p"
                  fontWeight={700}
                  color="error.main"
                  sx={{ ml: "36px", mt: 0.25 }}
                >
                  {line}
                </Typography>
              ))}
              {item.note ? (
                <Typography
                  variant="caption"
                  component="p"
                  sx={{
                    ml: "36px",
                    mt: 0.5,
                    px: 1,
                    py: 0.5,
                    borderRadius: "8px",
                    fontWeight: 600,
                    color: "warning.dark",
                    backgroundColor: alpha(theme.palette.warning.main, 0.14),
                  }}
                >
                  {item.note}
                </Typography>
              ) : null}
            </Box>
          ))}
        </Stack>

        <Divider />

        <Stack
          direction="row"
          alignItems="center"
          gap={1}
          sx={{ minHeight: 36 }}
        >
          <Typography variant="subtitle2" sx={{ flex: 1 }}>
            {formatCurrency(order.total)}
          </Typography>
          {isActive ? (
            <>
              <Tooltip title="Cancelar pedido">
                <span>
                  <IconButton
                    aria-label="Cancelar pedido"
                    onClick={handleCancel}
                    disabled={isPending}
                    sx={{
                      color: "text.secondary",
                      "&:hover": {
                        color: "error.main",
                        backgroundColor: alpha(theme.palette.error.main, 0.08),
                      },
                    }}
                  >
                    <CloseRoundedIcon />
                  </IconButton>
                </span>
              </Tooltip>
              <Button
                onClick={handleAdvance}
                loading={isPending}
                color={isNew ? "primary" : "secondary"}
                startIcon={
                  isNew ? <SoupKitchenRoundedIcon /> : <CheckRoundedIcon />
                }
              >
                {isNew ? "Aceitar" : "Entregar"}
              </Button>
            </>
          ) : null}
        </Stack>
      </Stack>
    </Card>
  );
}
