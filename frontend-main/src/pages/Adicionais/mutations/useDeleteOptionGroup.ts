import { useMutation, useQueryClient } from "@tanstack/react-query";

import { notifyRemove } from "@libs/notification";
import { productsKeys } from "@pages/Produtos/queries/keys";

import { deleteOptionGroup } from "../api/services/deleteOptionGroup";
import { optionGroupsKeys } from "../queries/keys";

export function useDeleteOptionGroup() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteOptionGroup,
    onSuccess: () => {
      notifyRemove();
      queryClient.invalidateQueries({ queryKey: optionGroupsKeys.all });
      queryClient.invalidateQueries({ queryKey: productsKeys.all });
    },
  });
}
