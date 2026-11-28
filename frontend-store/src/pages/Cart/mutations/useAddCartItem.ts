import { useMutation, useQueryClient } from "@tanstack/react-query";

import { addCartItem } from "../api/services/addCartItem";
import { cartKeys } from "../queries/keys";

export function useAddCartItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addCartItem,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: cartKeys.detail(variables.customerId),
      });
    },
  });
}
