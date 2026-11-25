export const storesKeys = {
  all: ["stores"] as const,
  lists: () => [...storesKeys.all, "list"] as const,
};
