function storeBase(companyPath: string, productName?: string) {
  const base = `/${encodeURIComponent(companyPath)}`;
  return productName ? `${base}/${encodeURIComponent(productName)}` : base;
}

export const searchCategoryParam = "categoria";

export const paths = {
  home: () => "/",
  store: (companyPath: string, productName?: string) =>
    storeBase(companyPath, productName),
  search: (companyPath: string, productName?: string, category?: string) => {
    const path = `${storeBase(companyPath, productName)}/buscar`;
    if (!category) return path;
    const searchParams = new URLSearchParams({
      [searchCategoryParam]: category,
    });
    return `${path}?${searchParams.toString()}`;
  },
  cart: (companyPath: string) => `${storeBase(companyPath)}/carrinho`,
  tab: (companyPath: string) => `${storeBase(companyPath)}/comanda`,
  profile: (companyPath: string) => `${storeBase(companyPath)}/perfil`,
};
