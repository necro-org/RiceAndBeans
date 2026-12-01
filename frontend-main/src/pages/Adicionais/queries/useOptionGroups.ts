import { useQuery } from "@tanstack/react-query";

import { getOptionGroups } from "../api/services/getOptionGroups";
import { optionGroupsKeys } from "./keys";

interface UseOptionGroupsParams {
  enabled?: boolean;
}

export function useOptionGroups({
  enabled = true,
}: UseOptionGroupsParams = {}) {
  return useQuery({
    queryKey: optionGroupsKeys.lists(),
    queryFn: getOptionGroups,
    enabled,
  });
}
