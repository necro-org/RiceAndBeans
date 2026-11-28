import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateCustomer } from "../api/services/updateCustomer";
import { customerKeys } from "../queries/keys";

export function useUpdateCustomer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateCustomer,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: customerKeys.detail(variables.customerId),
      });
    },
  });
}
