import api from "@libs/api";
import type { ProductResponse } from "../types/ProductResponse";

export async function getProducts() {
  const response = await api.get<ProductResponse[]>("/products/list-all");
  return response.data;
}
