import { useQuery } from "@tanstack/react-query";

import { getCompany } from "../api/services/getCompany";
import { companyKeys } from "./keys";

export function useCompany() {
  return useQuery({
    queryKey: companyKeys.formData(),
    queryFn: getCompany,
  });
}
