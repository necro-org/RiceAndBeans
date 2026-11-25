import api from "@libs/api";
import { createImageFormData } from "@utils/index";

export async function uploadCompanyImage(file: File) {
  const response = await api.patch<string>(
    "/companies/upload-image",
    createImageFormData(file),
  );
  return response.data;
}
