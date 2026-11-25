import { useMutation, useQueryClient } from "@tanstack/react-query";

import { notifyUpdate } from "@libs/notification";

import { updateProduct } from "../api/services/updateProduct";
import { productsKeys } from "../queries/keys";

export function useUpdateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateProduct,
    onSuccess: () => {
      notifyUpdate();
      queryClient.invalidateQueries({ queryKey: productsKeys.all });
    },
  });
}
