import { Button, Grid } from "@mui/material";
import ReceiptRoundedIcon from "@mui/icons-material/ReceiptRounded";
import { Link } from "react-router";

import PageContainer from "@components/PageContainer";
import { useNow } from "@hooks/useNow";
import { paths } from "@libs/paths";
import { useOpenTabs } from "@pages/Comandas/queries/useOpenTabs";

import type { OrderColumnConfig } from "./types/OrderColumnConfig";
import OrderColumn from "./components/OrderColumn";
import { toBoardOrders } from "./utils/toBoardOrders";

const COLUMNS: OrderColumnConfig[] = [
  {
    status: "Pending",
    title: "Recebidos",
    description: "Aguardando você aceitar",
    emptyText: "Nenhum pedido novo por enquanto",
    color: "warning",
  },
  {
    status: "InPreparation",
    title: "Em preparo",
    description: "Na cozinha agora",
    emptyText: "Nada no fogo",
    color: "primary",
  },
  {
    status: "Delivered",
    title: "Entregues",
    description: "Das comandas ainda abertas",
    emptyText: "Nenhum pedido entregue",
    color: "secondary",
  },
];

export default function Pedidos() {
  const pageTitle = "Pedidos";

  const { data, isLoading } = useOpenTabs();
  const now = useNow();

  const orders = toBoardOrders(data ?? []);

  return (
    <PageContainer
      title={pageTitle}
      breadcrumbs={[{ title: pageTitle }]}
      actions={
        <Button
          variant="outlined"
          startIcon={<ReceiptRoundedIcon />}
          component={Link}
          to={paths.comandas()}
        >
          Comandas
        </Button>
      }
    >
      <Grid container spacing={2}>
        {COLUMNS.map((column) => (
          <Grid key={column.status} size={{ xs: 12, md: 4 }}>
            <OrderColumn
              config={column}
              orders={orders.filter((order) => order.status === column.status)}
              loading={isLoading}
              now={now}
            />
          </Grid>
        ))}
      </Grid>
    </PageContainer>
  );
}
