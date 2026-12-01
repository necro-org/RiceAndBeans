import { useMutation, useQueryClient } from "@tanstack/react-query";

import { notifyUpdate } from "@libs/notification";
import { productsKeys } from "@pages/Produtos/queries/keys";

import { updateOptionGroup } from "../api/services/updateOptionGroup";
import { optionGroupsKeys } from "../queries/keys";

export function useUpdateOptionGroup() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateOptionGroup,
    onSuccess: () => {
      notifyUpdate();
      queryClient.invalidateQueries({ queryKey: optionGroupsKeys.all });
      queryClient.invalidateQueries({ queryKey: productsKeys.all });
    },
  });
}
