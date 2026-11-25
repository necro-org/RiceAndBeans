import api from "@libs/api";
import { createImageFormData } from "@utils/index";

export async function uploadUserImage(file: File) {
  const response = await api.patch<string>(
    "/users/upload-image",
    createImageFormData(file),
  );
  return response.data;
}
