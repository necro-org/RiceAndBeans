import api from "@libs/api";
import type { OptionGroupResponse } from "../types/OptionGroupResponse";

export async function getOptionGroups() {
  const response = await api.get<OptionGroupResponse[]>(
    "/option-groups/list-all",
  );
  return response.data;
}
