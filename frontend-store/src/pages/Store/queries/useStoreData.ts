import { useQuery } from "@tanstack/react-query";

import { useTableSession } from "@hooks/useTableSession";

import { getStoreData } from "../api/services/getStoreData";
import { storeDataKeys } from "./keys";

export function useStoreData(companyPath?: string) {
  const { tableId } = useTableSession();

  return useQuery({
    queryKey: storeDataKeys.detail(companyPath ?? "", tableId),
    queryFn: () => getStoreData(companyPath as string, tableId),
    enabled: !!companyPath,
    staleTime: 60_000,
  });
}
