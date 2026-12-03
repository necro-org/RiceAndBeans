export const tabKeys = {
  all: ["tab"] as const,
  currents: () => [...tabKeys.all, "current"] as const,
  current: (customerId: string) => [...tabKeys.currents(), customerId] as const,
  currentAtTable: (customerId: string, tableId: string | null) =>
    [...tabKeys.current(customerId), tableId] as const,
};
