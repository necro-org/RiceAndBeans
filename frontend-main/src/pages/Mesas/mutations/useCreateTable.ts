import { useMutation, useQueryClient } from "@tanstack/react-query";

import { notifyCreate } from "@libs/notification";

import { createTable } from "../api/services/createTable";
import { tablesKeys } from "../queries/keys";

export function useCreateTable() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTable,
    onSuccess: () => {
      notifyCreate();
      queryClient.invalidateQueries({ queryKey: tablesKeys.all });
    },
  });
}
