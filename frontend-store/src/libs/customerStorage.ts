function storageKey(companyPath: string) {
  return `rice-and-beans:customer:${companyPath}`;
}

export const customerStorage = {
  get: (companyPath: string) => {
    try {
      return localStorage.getItem(storageKey(companyPath));
    } catch {
      return null;
    }
  },
  set: (companyPath: string, customerId: string) => {
    try {
      localStorage.setItem(storageKey(companyPath), customerId);
    } catch {
      return;
    }
  },
};
