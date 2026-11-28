import { useMutation, useQueryClient } from "@tanstack/react-query";

import { removeCartItem } from "../api/services/removeCartItem";
import { cartKeys } from "../queries/keys";

export function useRemoveCartItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: removeCartItem,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: cartKeys.detail(variables.customerId),
      });
    },
  });
}
