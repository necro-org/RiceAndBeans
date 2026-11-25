import api from "@libs/api";
import type { StoreResponse } from "../types/StoreResponse";

export async function getStores() {
  const response = await api.get<StoreResponse[]>("/stores/get-stores");
  return response.data;
}
