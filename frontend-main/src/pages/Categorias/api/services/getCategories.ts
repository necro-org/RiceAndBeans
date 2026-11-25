import api from "@libs/api";
import type { CategoryResponse } from "../types/CategoryResponse";

export async function getCategories() {
  const response = await api.get<CategoryResponse[]>("/categories/list-all");
  return response.data;
}
