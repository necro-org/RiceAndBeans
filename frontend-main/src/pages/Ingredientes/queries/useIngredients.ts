import { useQuery } from "@tanstack/react-query";

import { getIngredients } from "../api/services/getIngredients";
import { ingredientsKeys } from "./keys";

interface UseIngredientsParams {
  enabled?: boolean;
}

export function useIngredients({ enabled = true }: UseIngredientsParams = {}) {
  return useQuery({
    queryKey: ingredientsKeys.lists(),
    queryFn: getIngredients,
    enabled,
  });
}
