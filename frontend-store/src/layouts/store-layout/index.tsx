import { useEffect } from "react";
import { Outlet, useNavigate, useParams } from "react-router";

import { paths } from "@libs/paths";
import { useStoreData } from "@pages/Store/queries/useStoreData";

import CustomerProvider from "@providers/CustomerProvider";

import StoreLayoutNav from "./components/StoreLayoutNav";

export default function StoreLayout() {
  const { companyPath = "" } = useParams<{ companyPath: string }>();
  const navigate = useNavigate();

  const { data, isError, isFetching } = useStoreData(companyPath);

  useEffect(() => {
    if (isError && !isFetching) navigate(paths.home());
  }, [isError, isFetching, navigate]);

  return (
    <CustomerProvider
      key={companyPath}
      companyPath={companyPath}
      companyId={data?.id}
    >
      <div className="bg-muted flex h-dvh w-full justify-center">
        <main className="bg-background sm:border-divider flex h-full w-full max-w-md flex-col sm:border-x sm:shadow-[0_0_40px_rgba(74,44,29,0.08)]">
          <div className="relative flex-1 overflow-hidden">
            <Outlet />
          </div>

          <StoreLayoutNav companyPath={companyPath} />
        </main>
      </div>
    </CustomerProvider>
  );
}
