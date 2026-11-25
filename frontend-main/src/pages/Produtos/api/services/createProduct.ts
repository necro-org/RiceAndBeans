import api from "@libs/api";
import type { CreateProductRequest } from "../types/CreateProductRequest";

export async function createProduct(data: CreateProductRequest) {
  await api.post("/products/create", data);
}
