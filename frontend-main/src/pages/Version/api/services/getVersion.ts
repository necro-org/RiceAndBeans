import api from "@libs/api";
import type { VersionResponse } from "../types/VersionResponse";

export async function getVersion() {
  const response = await api.get<VersionResponse>("/version");
  return response.data;
}
