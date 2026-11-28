import { useParams } from "react-router";

import { useGoTo } from "@hooks/useGoTo";
import { useCustomerSession } from "@hooks/useCustomerSession";

import PageHeader from "@components/PageHeader";
import PageTitle from "@components/PageTitle";

import ProfileForm from "./components/ProfileForm";
import ProfileHero from "./components/ProfileHero";

export default function Profile() {
  const { companyPath = "" } = useParams<{ companyPath: string }>();

  const { goToStore } = useGoTo();
  const { customer } = useCustomerSession();

  return (
    <div className="bg-background flex h-full w-full flex-col">
      <PageHeader onBack={() => goToStore(companyPath)}>
        <PageTitle>Perfil</PageTitle>
      </PageHeader>

      <div className="scrollbar-hide flex-1 overflow-y-auto">
        {customer ? (
          <>
            <ProfileHero name={customer.name} />
            <ProfileForm key={customer.id} customer={customer} />
          </>
        ) : (
          <div className="flex flex-col items-center gap-4 p-4">
            <div className="bg-muted-strong size-20 animate-pulse rounded-full" />
            <div className="bg-muted-strong h-12 w-full animate-pulse rounded-2xl" />
            <div className="bg-muted-strong h-12 w-full animate-pulse rounded-2xl" />
          </div>
        )}
      </div>
    </div>
  );
}
