import { useMutation, useQueryClient } from "@tanstack/react-query";

import { notifySuccess } from "@libs/notification";

import { closeTab } from "../api/services/closeTab";
import { tabsKeys } from "../queries/keys";

export function useCloseTab() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: closeTab,
    onSuccess: () => {
      notifySuccess("Comanda fechada");
      queryClient.invalidateQueries({ queryKey: tabsKeys.all });
    },
  });
}
