import { useState } from "react";
import { Box, Button, Grid, Skeleton, Stack, Typography } from "@mui/material";
import PaymentsRoundedIcon from "@mui/icons-material/PaymentsRounded";
import ReceiptLongRoundedIcon from "@mui/icons-material/ReceiptLongRounded";
import ReceiptRoundedIcon from "@mui/icons-material/ReceiptRounded";
import SoupKitchenRoundedIcon from "@mui/icons-material/SoupKitchenRounded";
import { Link } from "react-router";

import PageContainer from "@components/PageContainer";
import StatCard from "@components/StatCard";
import { useNow } from "@hooks/useNow";
import { paths } from "@libs/paths";
import { formatCurrency } from "@utils/index";

import TabCard from "./components/TabCard";
import TabDetailsDrawer from "./components/TabDetailsDrawer";
import { useOpenTabs } from "./queries/useOpenTabs";
import { isActiveOrder } from "./utils/isActiveOrder";

export default function Comandas() {
  const pageTitle = "Comandas";

  const { data, isLoading } = useOpenTabs();
  const now = useNow();
  const [selectedTabId, setSelectedTabId] = useState<string>();

  const tabs = data ?? [];
  const selectedTab = tabs.find((tab) => tab.id === selectedTabId);
  const openTotal = tabs.reduce((total, tab) => total + tab.total, 0);
  const activeOrders = tabs.flatMap((tab) =>
    tab.orders.filter(isActiveOrder),
  ).length;

  return (
    <PageContainer
      title={pageTitle}
      breadcrumbs={[{ title: pageTitle }]}
      actions={
        <Button
          variant="outlined"
          startIcon={<ReceiptLongRoundedIcon />}
          component={Link}
          to={paths.pedidos()}
        >
          Pedidos
        </Button>
      }
    >
      <Stack gap={3}>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 4 }}>
            <StatCard
              label="Comandas abertas"
              value={String(tabs.length)}
              caption="clientes na casa"
              icon={<ReceiptRoundedIcon />}
              loading={isLoading}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <StatCard
              label="Em andamento"
              value={String(activeOrders)}
              caption="pedidos recebidos ou em preparo"
              icon={<SoupKitchenRoundedIcon />}
              color="warning"
              loading={isLoading}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <StatCard
              label="A receber"
              value={formatCurrency(openTotal)}
              caption="somando as comandas abertas"
              icon={<PaymentsRoundedIcon />}
              color="secondary"
              loading={isLoading}
            />
          </Grid>
        </Grid>

        <Grid container spacing={2}>
          {isLoading ? (
            [0, 1, 2].map((index) => (
              <Grid key={index} size={{ xs: 12, sm: 6, lg: 4 }}>
                <Skeleton
                  variant="rounded"
                  height={196}
                  sx={{ borderRadius: "18px" }}
                />
              </Grid>
            ))
          ) : tabs.length ? (
            tabs.map((tab) => (
              <Grid key={tab.id} size={{ xs: 12, sm: 6, lg: 4 }}>
                <TabCard
                  tab={tab}
                  now={now}
                  onOpen={() => setSelectedTabId(tab.id)}
                />
              </Grid>
            ))
          ) : (
            <Grid size={12}>
              <Box
                sx={{
                  py: 6,
                  px: 2,
                  textAlign: "center",
                  borderRadius: "18px",
                  border: 1.5,
                  borderStyle: "dashed",
                  borderColor: "divider",
                }}
              >
                <Typography variant="h6">Nenhuma comanda aberta</Typography>
                <Typography variant="body2" color="text.secondary">
                  Assim que um cliente enviar o primeiro pedido, a comanda dele
                  aparece aqui
                </Typography>
              </Box>
            </Grid>
          )}
        </Grid>
      </Stack>

      <TabDetailsDrawer
        tab={selectedTab}
        onClose={() => setSelectedTabId(undefined)}
      />
    </PageContainer>
  );
}
