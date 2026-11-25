import api from "@libs/api";
import type { UpdateCategoryRequest } from "../types/UpdateCategoryRequest";

export async function updateCategory(data: UpdateCategoryRequest) {
  await api.put("/categories/update", data);
}
