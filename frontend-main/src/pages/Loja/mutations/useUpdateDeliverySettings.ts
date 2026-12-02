import { useMutation, useQueryClient } from "@tanstack/react-query";

import { notifyUpdate } from "@libs/notification";

import { updateDeliverySettings } from "../api/services/updateDeliverySettings";
import { companyKeys } from "../queries/keys";

export function useUpdateDeliverySettings() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateDeliverySettings,
    onSuccess: () => {
      notifyUpdate();
      queryClient.invalidateQueries({ queryKey: companyKeys.all });
    },
  });
}
