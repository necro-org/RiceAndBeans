import { useMutation, useQueryClient } from "@tanstack/react-query";

import { notifyUpdate } from "@libs/notification";

import { uploadUserImage } from "../api/services/uploadUserImage";
import type { GeneralDataResponse } from "../api/types/GeneralDataResponse";
import { userKeys } from "../queries/keys";

export function useUploadUserImage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: uploadUserImage,
    onSuccess: (urlImage) => {
      notifyUpdate();
      queryClient.setQueryData<GeneralDataResponse>(
        userKeys.generalData(),
        (oldData) => (oldData ? { ...oldData, urlImage } : oldData),
      );
    },
  });
}
