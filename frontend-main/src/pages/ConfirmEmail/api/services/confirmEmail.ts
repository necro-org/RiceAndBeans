import api from "@libs/api";

export async function confirmEmail(token: string) {
  await api.post("/auth/confirm-email", null, { params: { token } });
}
