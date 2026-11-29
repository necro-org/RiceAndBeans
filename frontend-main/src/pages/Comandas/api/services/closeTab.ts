import api from "@libs/api";

export async function closeTab(tabId: string) {
  await api.patch("/tabs/close", { tabId });
}
