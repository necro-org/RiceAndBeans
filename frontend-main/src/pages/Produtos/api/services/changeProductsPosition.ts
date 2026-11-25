import api from "@libs/api";
import type { ChangePositionRequest } from "../types/ChangePositionRequest";

export async function changeProductsPosition(data: ChangePositionRequest[]) {
  await api.patch("/products/change-position", data);
}
