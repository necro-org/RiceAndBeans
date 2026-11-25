export const userKeys = {
  all: ["user"] as const,
  generalData: () => [...userKeys.all, "generalData"] as const,
};
