import {
  Box,
  Card,
  CardActionArea,
  Chip,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";

import {
  formatCurrency,
  formatElapsed,
  formatPhone,
  formatTableName,
} from "@utils/index";

import type { OpenTabResponse } from "../api/types/OpenTabResponse";
import { isActiveOrder } from "../utils/isActiveOrder";

interface TabCardProps {
  tab: OpenTabResponse;
  now: number;
  onOpen: () => void;
}

export default function TabCard({ tab, now, onOpen }: TabCardProps) {
  const theme = useTheme();

  const activeOrders = tab.orders.filter(isActiveOrder).length;
  const ordersCount = tab.orders.length;

  return (
    <Card sx={{ height: "100%" }}>
      <CardActionArea
        onClick={onOpen}
        sx={{ height: "100%", p: 2.25, display: "block" }}
      >
        <Stack gap={2}>
          <Stack direction="row" alignItems="flex-start" gap={1.5}>
            <Box
              sx={{
                px: 1.25,
                py: 0.5,
                borderRadius: "12px",
                color: "primary.dark",
                backgroundColor: alpha(theme.palette.primary.main, 0.1),
              }}
            >
              <Typography variant="h5" component="span" sx={{ fontSize: 20 }}>
                #{tab.number}
              </Typography>
            </Box>
            <Stack sx={{ flex: 1, minWidth: 0 }}>
              <Typography variant="subtitle1" noWrap lineHeight={1.3}>
                {tab.customerName}
              </Typography>
              <Typography variant="caption" color="text.secondary" noWrap>
                {[
                  tab.tableName ? formatTableName(tab.tableName) : null,
                  tab.customerPhone
                    ? formatPhone(tab.customerPhone)
                    : "Sem telefone",
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </Typography>
            </Stack>
          </Stack>

          <Stack direction="row" gap={1} flexWrap="wrap">
            {activeOrders ? (
              <Chip
                size="small"
                color="warning"
                label={
                  activeOrders === 1
                    ? "1 pedido em andamento"
                    : `${activeOrders} pedidos em andamento`
                }
              />
            ) : (
              <Chip
                size="small"
                color="success"
                variant="outlined"
                label="Pronta para fechar"
              />
            )}
          </Stack>

          <Divider />

          <Stack direction="row" alignItems="flex-end" gap={1}>
            <Stack sx={{ flex: 1, minWidth: 0 }}>
              <Typography variant="caption" color="text.secondary">
                Aberta {formatElapsed(tab.openedAt, now)}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {ordersCount === 1 ? "1 pedido" : `${ordersCount} pedidos`}
              </Typography>
            </Stack>
            <Typography variant="h6" sx={{ fontSize: 20 }}>
              {formatCurrency(tab.total)}
            </Typography>
          </Stack>
        </Stack>
      </CardActionArea>
    </Card>
  );
}
