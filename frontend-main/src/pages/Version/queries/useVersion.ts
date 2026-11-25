import { useQuery } from "@tanstack/react-query";

import { getVersion } from "../api/services/getVersion";

export function useVersion() {
  return useQuery({ queryKey: ["version"], queryFn: getVersion });
}
