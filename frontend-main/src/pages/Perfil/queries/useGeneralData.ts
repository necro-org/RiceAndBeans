import { useQuery } from "@tanstack/react-query";

import { getGeneralData } from "../api/services/getGeneralData";
import { userKeys } from "./keys";

export function useGeneralData() {
  return useQuery({
    queryKey: userKeys.generalData(),
    queryFn: getGeneralData,
  });
}
