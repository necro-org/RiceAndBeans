import { useNavigate } from "react-router";

import { paths } from "@libs/paths";

export function useGoTo() {
  const navigate = useNavigate();

  return {
    goToHome: () => navigate(paths.home()),
    goToStore: (companyPath: string, productName?: string) =>
      navigate(paths.store(companyPath, productName)),
    goToSearch: (
      companyPath: string,
      productName?: string,
      category?: string,
    ) => navigate(paths.search(companyPath, productName, category)),
    goToCart: (companyPath: string) => navigate(paths.cart(companyPath)),
    goToTab: (companyPath: string) => navigate(paths.tab(companyPath)),
    goToProfile: (companyPath: string) => navigate(paths.profile(companyPath)),
  };
}
