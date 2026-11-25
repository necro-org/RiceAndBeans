import api from "@libs/api";

export async function recoverPassword(email: string) {
  await api.post("/recover-password/recover", null, { params: { email } });
}
