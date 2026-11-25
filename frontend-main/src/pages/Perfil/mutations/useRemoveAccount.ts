import { useMutation } from "@tanstack/react-query";

import { removeAccount } from "../api/services/removeAccount";

export function useRemoveAccount() {
  return useMutation({ mutationFn: removeAccount });
}
