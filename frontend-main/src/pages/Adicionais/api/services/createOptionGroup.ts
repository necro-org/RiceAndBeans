import api from "@libs/api";
import type { CreateOptionGroupRequest } from "../types/CreateOptionGroupRequest";

export async function createOptionGroup(data: CreateOptionGroupRequest) {
  await api.post("/option-groups/create", data);
}
