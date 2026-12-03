import {
  Alert,
  Box,
  Button,
  Chip,
  Divider,
  Drawer,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import LockRoundedIcon from "@mui/icons-material/LockRounded";

import { confirmAction } from "@libs/alert";
import {
  formatCurrency,
  formatPhone,
  formatTableName,
  formatTime,
} from "@utils/index";
import type { OpenTabResponse } from "@pages/Comandas/api/types/OpenTabResponse";
import type { TabSummaryResponse } from "@pages/Comandas/api/types/TabSummaryResponse";
import { useCloseTab } from "@pages/Comandas/mutations/useCloseTab";
import { isActiveOrder } from "@pages/Comandas/utils/isActiveOrder";

import TabOrder from "./components/TabOrder";

interface TabDetailsDrawerProps {
  tab: OpenTabResponse | TabSummaryResponse | undefined;
  onClose: () => void;
}

export default function TabDetailsDrawer({
  tab,
  onClose,
}: TabDetailsDrawerProps) {
  const { mutateAsync, isPending } = useCloseTab();

  const hasActiveOrders = !!tab?.orders.some(isActiveOrder);
  const closedAt = tab && "closedAt" in tab ? tab.closedAt : null;

  function handleCloseTab() {
    if (!tab) return;

    confirmAction(
      async () => {
        await mutateAsync(tab.id);
        onClose();
      },
      {
        title: `Fechar a comanda #${tab.number}?`,
        text: `Total de ${formatCurrency(tab.total)}. Se ${tab.customerName} pedir de novo, uma nova comanda é aberta.`,
        confirmButtonText: "Fechar comanda",
      },
    );
  }

  return (
    <Drawer
      anchor="right"
      open={!!tab}
      onClose={onClose}
      sx={{ zIndex: (theme) => theme.zIndex.modal }}
      slotProps={{
        paper: {
          sx: {
            width: { xs: "100%", sm: 440 },
            backgroundColor: "background.default",
          },
        },
      }}
    >
      {tab ? (
        <Stack sx={{ height: "100%" }}>
          <Stack
            direction="row"
            alignItems="flex-start"
            gap={1.5}
            sx={{ p: 2.5, backgroundColor: "background.paper" }}
          >
            <Stack sx={{ flex: 1, minWidth: 0 }}>
              <Typography variant="overline" color="primary.main">
                Comanda #{tab.number}
              </Typography>
              <Typography variant="h5" noWrap>
                {tab.customerName}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {[
                  tab.tableName ? formatTableName(tab.tableName) : null,
                  tab.customerPhone ? formatPhone(tab.customerPhone) : null,
                  `aberta às ${formatTime(tab.openedAt)}`,
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </Typography>
            </Stack>
            <IconButton aria-label="Fechar detalhes" onClick={onClose}>
              <CloseRoundedIcon />
            </IconButton>
          </Stack>

          <Divider />

          <Stack gap={1.5} sx={{ flex: 1, overflowY: "auto", p: 2.5 }}>
            {tab.orders.length ? (
              tab.orders.map((order, index) => (
                <TabOrder key={order.id} order={order} position={index + 1} />
              ))
            ) : (
              <Typography variant="body2" color="text.secondary">
                Nenhum pedido nesta comanda
              </Typography>
            )}
          </Stack>

          <Divider />

          <Box sx={{ p: 2.5, backgroundColor: "background.paper" }}>
            <Stack gap={2}>
              {hasActiveOrders && !closedAt ? (
                <Alert severity="warning" variant="outlined">
                  Entregue ou cancele os pedidos em andamento para fechar a
                  comanda
                </Alert>
              ) : null}
              <Stack direction="row" alignItems="center" gap={2}>
                <Stack sx={{ flex: 1 }}>
                  <Typography variant="caption" color="text.secondary">
                    Total da comanda
                  </Typography>
                  <Typography variant="h5">
                    {formatCurrency(tab.total)}
                  </Typography>
                </Stack>
                {closedAt ? (
                  <Chip
                    icon={<LockRoundedIcon />}
                    label={`Fechada às ${formatTime(closedAt)}`}
                    color="secondary"
                    variant="outlined"
                  />
                ) : (
                  <Button
                    size="medium"
                    startIcon={<LockRoundedIcon />}
                    onClick={handleCloseTab}
                    disabled={hasActiveOrders}
                    loading={isPending}
                  >
                    Fechar comanda
                  </Button>
                )}
              </Stack>
            </Stack>
          </Box>
        </Stack>
      ) : null}
    </Drawer>
  );
}
