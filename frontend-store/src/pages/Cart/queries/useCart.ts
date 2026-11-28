import { useQuery } from "@tanstack/react-query";

import { getCart } from "../api/services/getCart";
import { cartKeys } from "./keys";

export function useCart(customerId?: string) {
  return useQuery({
    queryKey: cartKeys.detail(customerId ?? ""),
    queryFn: () => getCart(customerId as string),
    enabled: !!customerId,
  });
}
