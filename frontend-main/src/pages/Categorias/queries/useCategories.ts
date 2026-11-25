import { useQuery } from "@tanstack/react-query";

import { getCategories } from "../api/services/getCategories";
import { categoriesKeys } from "./keys";

interface UseCategoriesParams {
  enabled?: boolean;
}

export function useCategories({ enabled = true }: UseCategoriesParams = {}) {
  return useQuery({
    queryKey: categoriesKeys.lists(),
    queryFn: getCategories,
    enabled,
  });
}
