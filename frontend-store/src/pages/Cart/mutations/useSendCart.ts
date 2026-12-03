import { useMutation, useQueryClient } from "@tanstack/react-query";

import { tabKeys } from "@pages/Tab/queries/keys";

import { sendCart } from "../api/services/sendCart";
import { cartKeys } from "../queries/keys";

export function useSendCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: sendCart,
    onSuccess: (_, { customerId }) => {
      queryClient.invalidateQueries({ queryKey: cartKeys.detail(customerId) });
      queryClient.invalidateQueries({ queryKey: tabKeys.current(customerId) });
    },
  });
}
