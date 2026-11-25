import api from "@libs/api";
import type { ResetPasswordRequest } from "../types/ResetPasswordRequest";

export async function resetPassword(data: ResetPasswordRequest) {
  await api.post("/recover-password/reset", data);
}
