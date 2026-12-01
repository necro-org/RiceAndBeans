import api from "@libs/api";
import type { UpdateOptionGroupRequest } from "../types/UpdateOptionGroupRequest";

export async function updateOptionGroup(data: UpdateOptionGroupRequest) {
  await api.put("/option-groups/update", data);
}
