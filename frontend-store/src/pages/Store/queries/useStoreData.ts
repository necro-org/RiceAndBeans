import { useQuery } from "@tanstack/react-query";

import { getStoreData } from "../api/services/getStoreData";
import { storeDataKeys } from "./keys";

export function useStoreData(companyPath?: string) {
  return useQuery({
    queryKey: storeDataKeys.detail(companyPath ?? ""),
    queryFn: () => getStoreData(companyPath as string),
    enabled: !!companyPath,
    staleTime: Infinity,
  });
}
