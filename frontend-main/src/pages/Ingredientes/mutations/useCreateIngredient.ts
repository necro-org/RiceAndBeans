import { useMutation, useQueryClient } from "@tanstack/react-query";

import { notifyCreate } from "@libs/notification";

import { createIngredient } from "../api/services/createIngredient";
import { ingredientsKeys } from "../queries/keys";

export function useCreateIngredient() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createIngredient,
    onSuccess: () => {
      notifyCreate();
      queryClient.invalidateQueries({ queryKey: ingredientsKeys.all });
    },
  });
}
