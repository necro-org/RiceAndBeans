import api from "@libs/api";
import type { CreateCategoryRequest } from "../types/CreateCategoryRequest";

export async function createCategory(data: CreateCategoryRequest) {
  await api.post("/categories/create", data);
}
