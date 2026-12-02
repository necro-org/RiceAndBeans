import { useMutation, useQueryClient } from "@tanstack/react-query";

import { notifyRemove } from "@libs/notification";

import { deleteTable } from "../api/services/deleteTable";
import { tablesKeys } from "../queries/keys";

export function useDeleteTable() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteTable,
    onSuccess: () => {
      notifyRemove();
      queryClient.invalidateQueries({ queryKey: tablesKeys.all });
    },
  });
}
