export const optionGroupsKeys = {
  all: ["option-groups"] as const,
  lists: () => [...optionGroupsKeys.all, "list"] as const,
};
