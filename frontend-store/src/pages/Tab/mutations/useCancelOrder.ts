import { useMutation, useQueryClient } from "@tanstack/react-query";

import { cancelOrder } from "../api/services/cancelOrder";
import { tabKeys } from "../queries/keys";

export function useCancelOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: cancelOrder,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: tabKeys.current(variables.customerId),
      });
    },
  });
}
