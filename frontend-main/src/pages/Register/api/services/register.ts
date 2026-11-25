import api from "@libs/api";
import type { AuthenticationResponse } from "@pages/Login/api/types/AuthenticationResponse";
import type { RegisterRequest } from "../types/RegisterRequest";

export async function register(data: RegisterRequest) {
  const response = await api.post<AuthenticationResponse>(
    "/auth/register",
    data,
  );
  return response.data;
}
