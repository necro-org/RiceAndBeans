import api from "@libs/api";
import type { AuthenticationResponse } from "../types/AuthenticationResponse";
import type { LoginRequest } from "../types/LoginRequest";

export async function login(data: LoginRequest) {
  const response = await api.post<AuthenticationResponse>("/auth/login", data);
  return response.data;
}
