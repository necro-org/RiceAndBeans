import { useMutation, useQueryClient } from "@tanstack/react-query";

import { notifyCreate } from "@libs/notification";
import { productsKeys } from "@pages/Produtos/queries/keys";

import { createOptionGroup } from "../api/services/createOptionGroup";
import { optionGroupsKeys } from "../queries/keys";

export function useCreateOptionGroup() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createOptionGroup,
    onSuccess: () => {
      notifyCreate();
      queryClient.invalidateQueries({ queryKey: optionGroupsKeys.all });
      queryClient.invalidateQueries({ queryKey: productsKeys.all });
    },
  });
}
