import { useMutation, useQueryClient } from "@tanstack/react-query";

import { notifyUpdate } from "@libs/notification";

import { updateCompany } from "../api/services/updateCompany";
import { companyKeys } from "../queries/keys";

export function useUpdateCompany() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateCompany,
    onSuccess: () => {
      notifyUpdate();
      queryClient.invalidateQueries({ queryKey: companyKeys.all });
    },
  });
}
