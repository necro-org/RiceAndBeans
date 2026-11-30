import api from "@libs/api";
import type { UpdateIngredientRequest } from "../types/UpdateIngredientRequest";

export async function updateIngredient(data: UpdateIngredientRequest) {
  await api.put("/ingredients/update", data);
}
