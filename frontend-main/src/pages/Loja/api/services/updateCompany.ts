import api from "@libs/api";
import type { UpdateCompanyRequest } from "../types/UpdateCompanyRequest";

export async function updateCompany(data: UpdateCompanyRequest) {
  await api.put("/companies/update-form-data", data);
}
