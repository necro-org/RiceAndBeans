import { useMutation, useQueryClient } from "@tanstack/react-query";

import { notifyRemove } from "@libs/notification";
import { productsKeys } from "@pages/Produtos/queries/keys";

import { deleteIngredient } from "../api/services/deleteIngredient";
import { ingredientsKeys } from "../queries/keys";

export function useDeleteIngredient() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteIngredient,
    onSuccess: () => {
      notifyRemove();
      queryClient.invalidateQueries({ queryKey: ingredientsKeys.all });
      queryClient.invalidateQueries({ queryKey: productsKeys.all });
    },
  });
}
