import api from "@libs/api";

export async function removeAccount(password: string) {
  await api.delete("/users/remove-account", { params: { password } });
}
