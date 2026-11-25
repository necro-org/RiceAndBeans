import api from "@libs/api";
import type { ChangePositionRequest } from "../types/ChangePositionRequest";

export async function changeCategoriesPosition(data: ChangePositionRequest[]) {
  await api.patch("/categories/change-position", data);
}
