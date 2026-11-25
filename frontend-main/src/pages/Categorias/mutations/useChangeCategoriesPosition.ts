import { useMutation, useQueryClient } from "@tanstack/react-query";

import { notifyUpdate } from "@libs/notification";

import { changeCategoriesPosition } from "../api/services/changeCategoriesPosition";
import { categoriesKeys } from "../queries/keys";

export function useChangeCategoriesPosition() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: changeCategoriesPosition,
    onSuccess: () => {
      notifyUpdate();
      queryClient.invalidateQueries({ queryKey: categoriesKeys.all });
    },
  });
}
