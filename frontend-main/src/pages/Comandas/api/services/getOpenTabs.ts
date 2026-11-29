import api from "@libs/api";
import type { OpenTabResponse } from "../types/OpenTabResponse";

export async function getOpenTabs() {
  const response = await api.get<OpenTabResponse[]>("/tabs/list-open");
  return response.data;
}
