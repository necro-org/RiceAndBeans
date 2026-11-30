import api from "@libs/api";
import type { IngredientResponse } from "../types/IngredientResponse";

export async function getIngredients() {
  const response = await api.get<IngredientResponse[]>("/ingredients/list-all");
  return response.data;
}
