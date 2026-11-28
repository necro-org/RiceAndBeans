import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createCustomer } from "../api/services/createCustomer";
import { customerKeys } from "../queries/keys";

export function useCreateCustomer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createCustomer,
    onSuccess: (customer) => {
      queryClient.setQueryData(customerKeys.detail(customer.id), customer);
    },
  });
}
