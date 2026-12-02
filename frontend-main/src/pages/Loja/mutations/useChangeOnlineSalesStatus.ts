import { useMutation, useQueryClient } from "@tanstack/react-query";

import { notifySuccess } from "@libs/notification";

import { changeOnlineSalesStatus } from "../api/services/changeOnlineSalesStatus";
import { companyKeys } from "../queries/keys";

export function useChangeOnlineSalesStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: changeOnlineSalesStatus,
    onSuccess: (_, { paused }) => {
      notifySuccess(
        paused ? "Vendas pelo site pausadas" : "Vendas pelo site retomadas",
      );
      queryClient.invalidateQueries({ queryKey: companyKeys.all });
    },
  });
}
