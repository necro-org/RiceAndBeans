import api from "@libs/api";
import type { CurrentTabResponse } from "../types/CurrentTabResponse";

export async function getCurrentTab(customerId: string) {
  const response = await api.get<CurrentTabResponse>("/tabs/get-current", {
    params: { customerId },
  });
  return response.data;
}
