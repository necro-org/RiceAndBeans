import { useMutation, useQueryClient } from "@tanstack/react-query";

import { notifyUpdate } from "@libs/notification";

import { updateTable } from "../api/services/updateTable";
import { tablesKeys } from "../queries/keys";

export function useUpdateTable() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateTable,
    onSuccess: () => {
      notifyUpdate();
      queryClient.invalidateQueries({ queryKey: tablesKeys.all });
    },
  });
}
