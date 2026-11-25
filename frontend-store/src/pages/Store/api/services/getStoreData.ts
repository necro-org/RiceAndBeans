import api from "@libs/api";
import type { GetStoreDataResponse } from "../types/GetStoreDataResponse";

export async function getStoreData(companyPath: string) {
  const response = await api.get<GetStoreDataResponse>(
    "/stores/get-store-data",
    { params: { companyPath } },
  );
  return response.data;
}
