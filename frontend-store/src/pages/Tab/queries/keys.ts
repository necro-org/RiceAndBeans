export const tabKeys = {
  all: ["tab"] as const,
  currents: () => [...tabKeys.all, "current"] as const,
  current: (customerId: string) => [...tabKeys.currents(), customerId] as const,
};
