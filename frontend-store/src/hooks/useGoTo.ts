import { useNavigate } from "react-router";

import { paths } from "@libs/paths";
import { withTableParam } from "@libs/tableParam";

import { useTableSession } from "./useTableSession";

export function useGoTo() {
  const navigate = useNavigate();
  const { tableId } = useTableSession();

  const goToInStore = (path: string) => navigate(withTableParam(path, tableId));

  return {
    goToHome: () => navigate(paths.home()),
    goToStore: (companyPath: string, productName?: string) =>
      goToInStore(paths.store(companyPath, productName)),
    goToSearch: (
      companyPath: string,
      productName?: string,
      category?: string,
    ) => goToInStore(paths.search(companyPath, productName, category)),
    goToCart: (companyPath: string) => goToInStore(paths.cart(companyPath)),
    goToTab: (companyPath: string) => goToInStore(paths.tab(companyPath)),
    goToProfile: (companyPath: string) =>
      goToInStore(paths.profile(companyPath)),
  };
}
