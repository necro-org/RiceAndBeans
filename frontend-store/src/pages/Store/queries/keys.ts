export const storeDataKeys = {
  all: ["storeData"] as const,
  details: () => [...storeDataKeys.all, "detail"] as const,
  detail: (companyPath: string) =>
    [...storeDataKeys.details(), companyPath] as const,
};
