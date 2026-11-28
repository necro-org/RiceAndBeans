import { useMemo, useState } from "react";

import { customerStorage } from "@libs/customerStorage";
import CustomerContext from "@contexts/CustomerContext";

import { useCustomer } from "@pages/Profile/queries/useCustomer";

import CustomerNameDialog from "@components/CustomerNameDialog";

interface CustomerProviderProps {
  companyPath: string;
  companyId?: string;
  children: React.ReactNode;
}

export default function CustomerProvider({
  companyPath,
  companyId,
  children,
}: CustomerProviderProps) {
  const [storedCustomerId, setStoredCustomerId] = useState(() =>
    customerStorage.get(companyPath),
  );

  const { data } = useCustomer(storedCustomerId);

  const customer = data && data.companyId === companyId ? data : null;

  const isStoredCustomerInvalid =
    data === null || (!!data && data.companyId !== companyId);

  const needsIdentification =
    !!companyId && (!storedCustomerId || isStoredCustomerInvalid);

  const contextValue = useMemo(() => ({ customer }), [customer]);

  function handleIdentified(customerId: string) {
    customerStorage.set(companyPath, customerId);
    setStoredCustomerId(customerId);
  }

  return (
    <CustomerContext.Provider value={contextValue}>
      {children}
      {needsIdentification && companyId && (
        <CustomerNameDialog
          companyId={companyId}
          onIdentified={handleIdentified}
        />
      )}
    </CustomerContext.Provider>
  );
}
