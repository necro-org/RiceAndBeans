import api from "@libs/api";
import type { CreateCustomerRequest } from "../types/CreateCustomerRequest";
import type { CustomerResponse } from "../types/CustomerResponse";

export async function createCustomer(data: CreateCustomerRequest) {
  const response = await api.post<CustomerResponse>("/customers/create", data);
  return response.data;
}
