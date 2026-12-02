import { useQuery } from "@tanstack/react-query";

import { getTables } from "../api/services/getTables";
import { tablesKeys } from "./keys";

interface UseTablesParams {
  enabled?: boolean;
}

export function useTables({ enabled = true }: UseTablesParams = {}) {
  return useQuery({
    queryKey: tablesKeys.lists(),
    queryFn: getTables,
    enabled,
  });
}
