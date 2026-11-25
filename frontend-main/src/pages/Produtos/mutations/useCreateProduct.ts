import { useMutation, useQueryClient } from "@tanstack/react-query";

import { notifyCreate } from "@libs/notification";

import { createProduct } from "../api/services/createProduct";
import { productsKeys } from "../queries/keys";

export function useCreateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createProduct,
    onSuccess: () => {
      notifyCreate();
      queryClient.invalidateQueries({ queryKey: productsKeys.all });
    },
  });
}
