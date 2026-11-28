import { createContext } from "react";

import type { CustomerResponse } from "@pages/Profile/api/types/CustomerResponse";

export interface CustomerContextState {
  customer: CustomerResponse | null;
}

const CustomerContext = createContext<CustomerContextState>({
  customer: null,
});

export default CustomerContext;
