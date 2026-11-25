import { useMutation, useQueryClient } from "@tanstack/react-query";

import { notifyUpdate } from "@libs/notification";

import { updateCategory } from "../api/services/updateCategory";
import { categoriesKeys } from "../queries/keys";

export function useUpdateCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateCategory,
    onSuccess: () => {
      notifyUpdate();
      queryClient.invalidateQueries({ queryKey: categoriesKeys.all });
    },
  });
}
