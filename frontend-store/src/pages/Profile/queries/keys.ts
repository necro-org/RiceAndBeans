export const customerKeys = {
  all: ["customer"] as const,
  details: () => [...customerKeys.all, "detail"] as const,
  detail: (customerId: string) =>
    [...customerKeys.details(), customerId] as const,
};
