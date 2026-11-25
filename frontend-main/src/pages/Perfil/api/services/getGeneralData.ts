import api from "@libs/api";
import type { GeneralDataResponse } from "../types/GeneralDataResponse";

export async function getGeneralData() {
  const response = await api.get<GeneralDataResponse>(
    "/users/get-general-data",
  );
  return response.data;
}
