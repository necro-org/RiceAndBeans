import api from "@libs/api";
import type { UpdateTableRequest } from "../types/UpdateTableRequest";

export async function updateTable(data: UpdateTableRequest) {
  await api.put("/tables/update", data);
}
