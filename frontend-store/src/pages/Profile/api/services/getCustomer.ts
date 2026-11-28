import { AxiosError, HttpStatusCode } from "axios";

import api from "@libs/api";
import type { CustomerResponse } from "../types/CustomerResponse";

export async function getCustomer(customerId: string) {
  try {
    const response = await api.get<CustomerResponse>("/customers/get", {
      params: { customerId },
    });
    return response.data;
  } catch (error) {
    if (
      error instanceof AxiosError &&
      error.response?.status === HttpStatusCode.NotFound
    ) {
      return null;
    }
    throw error;
  }
}
