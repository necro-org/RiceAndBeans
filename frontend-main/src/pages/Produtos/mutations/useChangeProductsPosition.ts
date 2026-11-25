import { useMutation, useQueryClient } from "@tanstack/react-query";

import { notifyUpdate } from "@libs/notification";

import { changeProductsPosition } from "../api/services/changeProductsPosition";
import { productsKeys } from "../queries/keys";

export function useChangeProductsPosition() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: changeProductsPosition,
    onSuccess: () => {
      notifyUpdate();
      queryClient.invalidateQueries({ queryKey: productsKeys.all });
    },
  });
}
