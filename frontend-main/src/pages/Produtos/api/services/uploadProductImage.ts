import api from "@libs/api";
import { createImageFormData } from "@utils/index";

interface UploadProductImageParams {
  productId: string;
  file: File;
}

export async function uploadProductImage({
  productId,
  file,
}: UploadProductImageParams) {
  const response = await api.patch<string>(
    "/products/upload-image",
    createImageFormData(file),
    { params: { productId } },
  );
  return response.data;
}
