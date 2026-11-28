import { env } from "@libs/env";
import { useCompany } from "@pages/Loja/queries/useCompany";

export function useStoreUrl() {
  const { data: company } = useCompany();

  if (!env.urlStore || !company?.path) return undefined;

  return `${env.urlStore.replace(/\/$/, "")}/${encodeURIComponent(company.path)}`;
}
