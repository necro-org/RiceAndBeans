import { useMutation } from "@tanstack/react-query";

import { resetPassword } from "../api/services/resetPassword";

export function useResetPassword() {
  return useMutation({ mutationFn: resetPassword });
}
