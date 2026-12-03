export const storeDataKeys = {
  all: ["storeData"] as const,
  details: () => [...storeDataKeys.all, "detail"] as const,
  detail: (companyPath: string, tableId: string | null) =>
    [...storeDataKeys.details(), companyPath, tableId] as const,
};
