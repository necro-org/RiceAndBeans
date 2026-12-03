import { useState } from "react";
import { Chip, Grid, Stack, Typography } from "@mui/material";
import AccountBalanceWalletRoundedIcon from "@mui/icons-material/AccountBalanceWalletRounded";
import HourglassTopRoundedIcon from "@mui/icons-material/HourglassTopRounded";
import PaymentsRoundedIcon from "@mui/icons-material/PaymentsRounded";
import ReceiptRoundedIcon from "@mui/icons-material/ReceiptRounded";

import DataTable from "@components/DataTable";
import PageContainer from "@components/PageContainer";
import StatCard from "@components/StatCard";
import {
  formatCurrency,
  formatTime,
  getDayPeriod,
  pluralize,
  startOfDay,
} from "@utils/index";
import type { TabSummaryResponse } from "@pages/Comandas/api/types/TabSummaryResponse";
import TabDetailsDrawer from "@pages/Comandas/components/TabDetailsDrawer";
import { useTabsByPeriod } from "@pages/Comandas/queries/useTabsByPeriod";
import { summarizeTabs } from "@pages/Comandas/utils/summarizeTabs";

import DayPicker from "./components/DayPicker";

export default function Historico() {
  const pageTitle = "Histórico";

  const [day, setDay] = useState(() => startOfDay(new Date()));
  const [selectedTabId, setSelectedTabId] = useState<string>();

  const { data, isLoading, isFetching } = useTabsByPeriod(getDayPeriod(day));

  const tabs = data ?? [];
  const summary = summarizeTabs(tabs);
  const selectedTab = tabs.find((tab) => tab.id === selectedTabId);

  return (
    <PageContainer
      title={pageTitle}
      breadcrumbs={[{ title: pageTitle }]}
      actions={<DayPicker value={day} onChange={setDay} />}
    >
      <Stack gap={3}>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
            <StatCard
              label="Faturamento"
              value={formatCurrency(summary.revenue)}
              caption={`${pluralize(summary.tabsCount, "comanda", "comandas")} · ${pluralize(summary.ordersCount, "pedido", "pedidos")}`}
              icon={<PaymentsRoundedIcon />}
              loading={isLoading}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
            <StatCard
              label="Recebido"
              value={formatCurrency(summary.received)}
              caption={pluralize(
                summary.closedTabsCount,
                "comanda fechada",
                "comandas fechadas",
              )}
              icon={<AccountBalanceWalletRoundedIcon />}
              color="secondary"
              loading={isLoading}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
            <StatCard
              label="Em aberto"
              value={formatCurrency(summary.pending)}
              caption={pluralize(
                summary.openTabsCount,
                "comanda aberta",
                "comandas abertas",
              )}
              icon={<HourglassTopRoundedIcon />}
              color="warning"
              loading={isLoading}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
            <StatCard
              label="Ticket médio"
              value={formatCurrency(summary.averageTicket)}
              caption={
                summary.canceledOrdersCount
                  ? `${pluralize(summary.canceledOrdersCount, "cancelado", "cancelados")} (${formatCurrency(summary.canceled)})`
                  : "por comanda"
              }
              icon={<ReceiptRoundedIcon />}
              color="info"
              loading={isLoading}
            />
          </Grid>
        </Grid>

        <DataTable<TabSummaryResponse>
          tableKey="tabs-history"
          data={tabs}
          isLoading={isLoading}
          isFetching={isFetching}
          onRowClick={(tab) => setSelectedTabId(tab.id)}
          onKeyDown={(key, tab) => {
            if (key === "Enter") setSelectedTabId(tab.id);
          }}
          columns={[
            {
              field: "number",
              headerName: "Comanda",
              width: 110,
              renderCell: ({ value }) => (
                <Typography
                  variant="body2"
                  fontWeight={800}
                  color="primary.dark"
                >
                  #{value}
                </Typography>
              ),
            },
            {
              field: "tableName",
              headerName: "Mesa",
              width: 130,
              renderCell: ({ value }) => (
                <Typography
                  variant="body2"
                  color={value ? "text.primary" : "text.secondary"}
                  noWrap
                >
                  {value ?? "—"}
                </Typography>
              ),
            },
            {
              field: "customerName",
              headerName: "Cliente",
              flex: 1,
              minWidth: 160,
              renderCell: ({ value }) => (
                <Typography variant="body2" fontWeight={600} noWrap>
                  {value}
                </Typography>
              ),
            },
            {
              field: "openedAt",
              headerName: "Abertura",
              width: 110,
              valueFormatter: (value: string) => formatTime(value),
            },
            {
              field: "closedAt",
              headerName: "Fechamento",
              width: 120,
              valueFormatter: (value?: string | null) =>
                value ? formatTime(value) : "—",
            },
            {
              field: "status",
              headerName: "Situação",
              width: 120,
              renderCell: ({ value }) =>
                value === "Closed" ? (
                  <Chip
                    label="Fechada"
                    size="small"
                    color="secondary"
                    variant="outlined"
                  />
                ) : (
                  <Chip label="Aberta" size="small" color="warning" />
                ),
            },
            {
              field: "orders",
              headerName: "Pedidos",
              width: 100,
              align: "right",
              headerAlign: "right",
              sortComparator: (a: number, b: number) => a - b,
              valueGetter: (_value, row) =>
                row.orders.filter((order) => order.status !== "Canceled")
                  .length,
            },
            {
              field: "total",
              headerName: "Total",
              width: 130,
              align: "right",
              headerAlign: "right",
              renderCell: ({ value }) => (
                <Typography variant="body2" fontWeight={700}>
                  {formatCurrency(value)}
                </Typography>
              ),
            },
          ]}
        />
      </Stack>

      <TabDetailsDrawer
        tab={selectedTab}
        onClose={() => setSelectedTabId(undefined)}
      />
    </PageContainer>
  );
}
