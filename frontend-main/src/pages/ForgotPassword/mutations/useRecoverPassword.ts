import { useMutation } from "@tanstack/react-query";

import { recoverPassword } from "../api/services/recoverPassword";

export function useRecoverPassword() {
  return useMutation({ mutationFn: recoverPassword });
}
