export const tabsKeys = {
  all: ["tabs"] as const,
  open: () => [...tabsKeys.all, "open"] as const,
  periods: () => [...tabsKeys.all, "period"] as const,
  period: (startDate: string, endDate: string) =>
    [...tabsKeys.periods(), startDate, endDate] as const,
};
