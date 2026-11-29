import { Grid, Stack } from "@mui/material";
import HourglassTopRoundedIcon from "@mui/icons-material/HourglassTopRounded";
import PaymentsRoundedIcon from "@mui/icons-material/PaymentsRounded";
import ReceiptLongRoundedIcon from "@mui/icons-material/ReceiptLongRounded";
import ReceiptRoundedIcon from "@mui/icons-material/ReceiptRounded";

import PageContainer from "@components/PageContainer";
import StatCard from "@components/StatCard";
import useAuth from "@hooks/useAuth";
import { useNow } from "@hooks/useNow";
import {
  addDays,
  formatCurrency,
  formatPercentChange,
  getDayPeriod,
  pluralize,
  startOfDay,
} from "@utils/index";
import { useOpenTabs } from "@pages/Comandas/queries/useOpenTabs";
import { useTabsByPeriod } from "@pages/Comandas/queries/useTabsByPeriod";
import { summarizeTabs } from "@pages/Comandas/utils/summarizeTabs";
import { useCompany } from "@pages/Loja/queries/useCompany";

import KitchenStatus from "./components/KitchenStatus";
import PainelHero from "./components/PainelHero";
import TopProducts from "./components/TopProducts";
import { getTopProducts } from "./utils/getTopProducts";
import { sumRevenueUntil } from "./utils/sumRevenueUntil";

const dayInMs = 24 * 60 * 60 * 1000;

export default function Painel() {
  const { user } = useAuth();
  const now = useNow();
  const { data: company } = useCompany();

  const today = startOfDay(new Date(now));
  const todayTabs = useTabsByPeriod(getDayPeriod(today));
  const yesterdayTabs = useTabsByPeriod(getDayPeriod(addDays(today, -1)));
  const openTabs = useOpenTabs();

  const firstName = user?.name.split(" ")[0];
  const summary = summarizeTabs(todayTabs.data ?? []);
  const openTotal = (openTabs.data ?? []).reduce(
    (total, tab) => total + tab.total,
    0,
  );

  const yesterdayRevenue = sumRevenueUntil(
    yesterdayTabs.data ?? [],
    now - dayInMs,
  );
  const revenueChange = formatPercentChange(summary.revenue, yesterdayRevenue);
  const revenueCaption =
    revenueChange === null
      ? "sem vendas ontem até agora"
      : `${revenueChange >= 0 ? "+" : ""}${revenueChange}% vs. ontem até agora`;

  return (
    <PageContainer>
      <Stack gap={3}>
        <PainelHero firstName={firstName} company={company} />

        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
            <StatCard
              label="Faturamento hoje"
              value={formatCurrency(summary.revenue)}
              caption={revenueCaption}
              icon={<PaymentsRoundedIcon />}
              loading={todayTabs.isLoading}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
            <StatCard
              label="Pedidos hoje"
              value={String(summary.ordersCount)}
              caption={
                summary.canceledOrdersCount
                  ? pluralize(
                      summary.canceledOrdersCount,
                      "cancelado",
                      "cancelados",
                    )
                  : "nenhum cancelado"
              }
              icon={<ReceiptLongRoundedIcon />}
              color="warning"
              loading={todayTabs.isLoading}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
            <StatCard
              label="Ticket médio"
              value={formatCurrency(summary.averageTicket)}
              caption={`em ${pluralize(summary.tabsCount, "comanda", "comandas")} hoje`}
              icon={<ReceiptRoundedIcon />}
              color="info"
              loading={todayTabs.isLoading}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
            <StatCard
              label="A receber"
              value={formatCurrency(openTotal)}
              caption={`${pluralize(openTabs.data?.length ?? 0, "comanda aberta", "comandas abertas")} agora`}
              icon={<HourglassTopRoundedIcon />}
              color="secondary"
              loading={openTabs.isLoading}
            />
          </Grid>
        </Grid>

        <Grid container spacing={2}>
          <Grid size={{ xs: 12, lg: 6 }}>
            <KitchenStatus
              openTabs={openTabs.data ?? []}
              now={now}
              loading={openTabs.isLoading}
            />
          </Grid>
          <Grid size={{ xs: 12, lg: 6 }}>
            <TopProducts
              products={getTopProducts(todayTabs.data ?? [], 5)}
              loading={todayTabs.isLoading}
            />
          </Grid>
        </Grid>
      </Stack>
    </PageContainer>
  );
}
