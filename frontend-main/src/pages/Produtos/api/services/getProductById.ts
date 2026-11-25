import api from "@libs/api";
import type { GetProductResponse } from "../types/GetProductResponse";

export async function getProductById(productId: string) {
  const response = await api.get<GetProductResponse>("/products/get", {
    params: { productId },
  });
  return response.data;
}
