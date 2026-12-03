import api from "@libs/api";
import type { CurrentTabResponse } from "../types/CurrentTabResponse";

export async function getCurrentTab(
  customerId: string,
  tableId: string | null,
) {
  const response = await api.get<CurrentTabResponse>("/tabs/get-current", {
    params: { customerId, tableId: tableId ?? undefined },
  });
  return response.data;
}
