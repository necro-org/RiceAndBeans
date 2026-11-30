import { useMutation, useQueryClient } from "@tanstack/react-query";

import { notifyUpdate } from "@libs/notification";
import { productsKeys } from "@pages/Produtos/queries/keys";

import { updateIngredient } from "../api/services/updateIngredient";
import { ingredientsKeys } from "../queries/keys";

export function useUpdateIngredient() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateIngredient,
    onSuccess: () => {
      notifyUpdate();
      queryClient.invalidateQueries({ queryKey: ingredientsKeys.all });
      queryClient.invalidateQueries({ queryKey: productsKeys.all });
    },
  });
}
