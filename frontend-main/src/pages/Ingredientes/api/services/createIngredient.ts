import api from "@libs/api";
import type { CreateIngredientRequest } from "../types/CreateIngredientRequest";
import type { IngredientResponse } from "../types/IngredientResponse";

export async function createIngredient(data: CreateIngredientRequest) {
  const response = await api.post<IngredientResponse>(
    "/ingredients/create",
    data,
  );
  return response.data;
}
