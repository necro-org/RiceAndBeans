import { useMutation, useQueryClient } from "@tanstack/react-query";

import { notifyUpdate } from "@libs/notification";

import { uploadProductImage } from "../api/services/uploadProductImage";
import type { GetProductResponse } from "../api/types/GetProductResponse";
import { productsKeys } from "../queries/keys";

export function useUploadProductImage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: uploadProductImage,
    onSuccess: (urlImage, { productId }) => {
      notifyUpdate();
      queryClient.setQueryData<GetProductResponse>(
        productsKeys.detail(productId),
        (oldData) => (oldData ? { ...oldData, urlImage } : oldData),
      );
    },
  });
}
