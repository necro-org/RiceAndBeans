import { useQuery } from "@tanstack/react-query";

import { getCustomer } from "../api/services/getCustomer";
import { customerKeys } from "./keys";

export function useCustomer(customerId: string | null) {
  return useQuery({
    queryKey: customerKeys.detail(customerId ?? ""),
    queryFn: () => getCustomer(customerId as string),
    enabled: !!customerId,
    staleTime: Infinity,
  });
}
