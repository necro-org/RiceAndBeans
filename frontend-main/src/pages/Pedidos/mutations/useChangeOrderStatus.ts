import { useMutation, useQueryClient } from "@tanstack/react-query";

import { notifySuccess } from "@libs/notification";
import { tabsKeys } from "@pages/Comandas/queries/keys";
import type { OrderStatus } from "@pages/Comandas/api/types/OrderStatus";

import { changeOrderStatus } from "../api/services/changeOrderStatus";

const successMessages: Partial<Record<OrderStatus, string>> = {
  InPreparation: "Pedido aceito, bom preparo!",
  Delivered: "Pedido entregue",
  Canceled: "Pedido cancelado",
};

export function useChangeOrderStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: changeOrderStatus,
    onSuccess: (_data, { status }) => {
      const message = successMessages[status];
      if (message) notifySuccess(message);
      queryClient.invalidateQueries({ queryKey: tabsKeys.all });
    },
  });
}
