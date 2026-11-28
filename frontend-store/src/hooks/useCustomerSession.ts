import { useContext } from "react";

import CustomerContext, {
  type CustomerContextState,
} from "@contexts/CustomerContext";

export function useCustomerSession() {
  return useContext<CustomerContextState>(CustomerContext);
}
