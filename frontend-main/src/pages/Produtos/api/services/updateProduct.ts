import api from "@libs/api";
import type { UpdateProductRequest } from "../types/UpdateProductRequest";

export async function updateProduct(data: UpdateProductRequest) {
  await api.put("/products/update", data);
}
