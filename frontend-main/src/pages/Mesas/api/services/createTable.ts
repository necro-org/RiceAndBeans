import api from "@libs/api";
import type { CreateTableRequest } from "../types/CreateTableRequest";

export async function createTable(data: CreateTableRequest) {
  await api.post("/tables/create", data);
}
