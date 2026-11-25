export const companyKeys = {
  all: ["company"] as const,
  formData: () => [...companyKeys.all, "formData"] as const,
};
