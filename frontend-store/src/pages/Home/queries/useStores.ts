import { useQuery } from "@tanstack/react-query";

import { getStores } from "../api/services/getStores";
import { storesKeys } from "./keys";

export function useStores() {
  return useQuery({
    queryKey: storesKeys.lists(),
    queryFn: getStores,
  });
}
