import { useQuery } from "@tanstack/react-query";

import { getProducts } from "../api/services/getProducts";
import { productsKeys } from "./keys";

export function useProducts() {
  return useQuery({
    queryKey: productsKeys.lists(),
    queryFn: getProducts,
  });
}
