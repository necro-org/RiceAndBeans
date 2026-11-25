import { useQuery } from "@tanstack/react-query";

import { getProductById } from "../api/services/getProductById";
import { productsKeys } from "./keys";

export function useProduct(id?: string) {
  return useQuery({
    queryKey: productsKeys.detail(id ?? ""),
    queryFn: () => getProductById(id as string),
    enabled: !!id,
  });
}
