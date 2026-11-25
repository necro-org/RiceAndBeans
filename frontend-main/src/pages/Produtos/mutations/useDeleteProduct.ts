import { useMutation, useQueryClient } from "@tanstack/react-query";

import { notifyRemove } from "@libs/notification";

import { deleteProduct } from "../api/services/deleteProduct";
import { productsKeys } from "../queries/keys";

export function useDeleteProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => {
      notifyRemove();
      queryClient.invalidateQueries({ queryKey: productsKeys.all });
    },
  });
}
