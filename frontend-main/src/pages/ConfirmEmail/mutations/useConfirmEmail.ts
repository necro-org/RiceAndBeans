import { useMutation } from "@tanstack/react-query";

import { confirmEmail } from "../api/services/confirmEmail";

export function useConfirmEmail() {
  return useMutation({
    mutationFn: confirmEmail,
    meta: { skipGlobalErrorHandler: true },
  });
}
