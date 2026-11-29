import { Button, Stack } from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { Link } from "react-router";

import SectionCard from "@components/SectionCard";
import { paths } from "@libs/paths";
import type { OpenTabResponse } from "@pages/Comandas/api/types/OpenTabResponse";
import { isLateOrder } from "@pages/Pedidos/utils/isLateOrder";

import KitchenStatusItem from "./components/KitchenStatusItem";

interface KitchenStatusProps {
  openTabs: OpenTabResponse[];
  now: number;
  loading: boolean;
}

export default function KitchenStatus({
  openTabs,
  now,
  loading,
}: KitchenStatusProps) {
  const orders = openTabs.flatMap((tab) => tab.orders);
  const countByStatus = (status: string) =>
    orders.filter((order) => order.status === status).length;

  return (
    <SectionCard
      title="Agora na cozinha"
      subtitle="Pedidos das comandas abertas"
      sx={{ height: "100%" }}
      action={
        <Button
          variant="outlined"
          endIcon={<ArrowForwardRoundedIcon />}
          component={Link}
          to={paths.pedidos()}
        >
          Ver pedidos
        </Button>
      }
    >
      <Stack direction="row" gap={1.5}>
        <KitchenStatusItem
          label="Aguardando aceite"
          value={countByStatus("Pending")}
          color="warning"
          loading={loading}
        />
        <KitchenStatusItem
          label="Em preparo"
          value={countByStatus("InPreparation")}
          color="primary"
          loading={loading}
        />
        <KitchenStatusItem
          label="Atrasados"
          value={orders.filter((order) => isLateOrder(order, now)).length}
          color="error"
          loading={loading}
        />
      </Stack>
    </SectionCard>
  );
}
