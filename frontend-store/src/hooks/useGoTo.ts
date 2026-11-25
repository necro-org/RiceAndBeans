import { useNavigate } from "react-router";

import { paths } from "@libs/paths";

export function useGoTo() {
  const navigate = useNavigate();

  return {
    goToHome: () => navigate(paths.home()),
    goToStore: (companyPath: string, productName?: string) =>
      navigate(paths.store(companyPath, productName)),
    goToSearchProduct: (companyPath: string, productName?: string) =>
      navigate(paths.searchProduct(companyPath, productName)),
    goToSearchCategory: (
      companyPath: string,
      productName?: string,
      category?: string,
    ) => navigate(paths.searchCategory(companyPath, productName, category)),
  };
}
