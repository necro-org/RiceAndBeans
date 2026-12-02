import { useMutation, useQueryClient } from "@tanstack/react-query";

import { notifyUpdate } from "@libs/notification";

import { changeTablesPosition } from "../api/services/changeTablesPosition";
import { tablesKeys } from "../queries/keys";

export function useChangeTablesPosition() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: changeTablesPosition,
    onSuccess: () => {
      notifyUpdate();
      queryClient.invalidateQueries({ queryKey: tablesKeys.all });
    },
  });
}
