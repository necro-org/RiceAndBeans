import { useEffect } from "react";
import { Outlet, useNavigate, useParams } from "react-router";
import { House, ShoppingBag, User } from "lucide-react";

import { paths } from "@libs/paths";
import { useStoreData } from "@pages/Store/queries/useStoreData";

import StoreLayoutNavButton from "./components/StoreLayoutNavButton";

export default function StoreLayout() {
  const { companyPath } = useParams<{ companyPath: string }>();
  const navigate = useNavigate();

  const { isError, isFetching } = useStoreData(companyPath);

  useEffect(() => {
    if (isError && !isFetching) navigate(paths.home());
  }, [isError, isFetching, navigate]);

  return (
    <div className="bg-feed flex h-dvh w-full justify-center">
      <main className="bg-feed flex h-full w-full max-w-md flex-col">
        <div className="relative flex-1 overflow-hidden">
          <Outlet />
        </div>

        <nav className="bg-feed flex justify-around border-t border-white/10 px-6 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
          <StoreLayoutNavButton
            icon={<House className="size-5" />}
            label="Início"
            selected
          />
          <StoreLayoutNavButton
            icon={<ShoppingBag className="size-5" />}
            label="Carrinho"
          />
          <StoreLayoutNavButton
            icon={<User className="size-5" />}
            label="Perfil"
          />
        </nav>
      </main>
    </div>
  );
}
