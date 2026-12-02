export const tablesKeys = {
  all: ["tables"] as const,
  lists: () => [...tablesKeys.all, "list"] as const,
};
