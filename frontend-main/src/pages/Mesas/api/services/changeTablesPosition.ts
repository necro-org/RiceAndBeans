import api from "@libs/api";
import type { ChangePositionRequest } from "../types/ChangePositionRequest";

export async function changeTablesPosition(data: ChangePositionRequest[]) {
  await api.patch("/tables/change-position", data);
}
