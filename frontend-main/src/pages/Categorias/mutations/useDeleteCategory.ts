import { useMutation, useQueryClient } from "@tanstack/react-query";

import { notifyRemove } from "@libs/notification";

import { deleteCategory } from "../api/services/deleteCategory";
import { categoriesKeys } from "../queries/keys";

export function useDeleteCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCategory,
    onSuccess: () => {
      notifyRemove();
      queryClient.invalidateQueries({ queryKey: categoriesKeys.all });
    },
  });
}
