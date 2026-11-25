import api from "@libs/api";
import type { UpdateUserRequest } from "../types/UpdateUserRequest";

export async function updateUser(data: UpdateUserRequest) {
  await api.put("/users/update-form-data", data);
}
