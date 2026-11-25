import { useMutation, useQueryClient } from "@tanstack/react-query";

import { notifyUpdate } from "@libs/notification";

import { uploadCompanyImage } from "../api/services/uploadCompanyImage";
import type { CompanyResponse } from "../api/types/CompanyResponse";
import { companyKeys } from "../queries/keys";

export function useUploadCompanyImage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: uploadCompanyImage,
    onSuccess: (urlImage) => {
      notifyUpdate();
      queryClient.setQueryData<CompanyResponse>(
        companyKeys.formData(),
        (oldData) => (oldData ? { ...oldData, urlImage } : oldData),
      );
    },
  });
}
