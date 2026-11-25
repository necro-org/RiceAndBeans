import api from "@libs/api";
import type { CompanyResponse } from "../types/CompanyResponse";

export async function getCompany() {
  const response = await api.get<CompanyResponse>("/companies/get-form-data");
  return response.data;
}
