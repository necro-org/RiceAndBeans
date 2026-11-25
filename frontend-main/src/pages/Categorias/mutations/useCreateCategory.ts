import { useMutation, useQueryClient } from "@tanstack/react-query";

import { notifyCreate } from "@libs/notification";

import { createCategory } from "../api/services/createCategory";
import { categoriesKeys } from "../queries/keys";

export function useCreateCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createCategory,
    onSuccess: () => {
      notifyCreate();
      queryClient.invalidateQueries({ queryKey: categoriesKeys.all });
    },
  });
}
