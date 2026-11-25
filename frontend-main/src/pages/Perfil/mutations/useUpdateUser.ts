import { useMutation, useQueryClient } from "@tanstack/react-query";

import { notifyUpdate } from "@libs/notification";

import { updateUser } from "../api/services/updateUser";
import { userKeys } from "../queries/keys";

export function useUpdateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateUser,
    onSuccess: () => {
      notifyUpdate();
      queryClient.invalidateQueries({ queryKey: userKeys.all });
    },
  });
}
