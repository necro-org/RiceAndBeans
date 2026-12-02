import api from "@libs/api";
import type { TableResponse } from "../types/TableResponse";

export async function getTables() {
  const response = await api.get<TableResponse[]>("/tables/list-all");
  return response.data;
}
