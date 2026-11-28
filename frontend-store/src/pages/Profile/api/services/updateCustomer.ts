import api from "@libs/api";
import type { UpdateCustomerRequest } from "../types/UpdateCustomerRequest";

export async function updateCustomer(data: UpdateCustomerRequest) {
  await api.put("/customers/update", data);
}
