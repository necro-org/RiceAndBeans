import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateCartItem } from "../api/services/updateCartItem";
import { cartKeys } from "../queries/keys";

export function useUpdateCartItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateCartItem,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: cartKeys.detail(variables.customerId),
      });
    },
  });
}
