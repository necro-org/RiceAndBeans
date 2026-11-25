function storeBase(companyPath: string, productName?: string) {
  const base = `/${encodeURIComponent(companyPath)}`;
  return productName ? `${base}/${encodeURIComponent(productName)}` : base;
}

export const paths = {
  home: () => "/",
  store: (companyPath: string, productName?: string) =>
    storeBase(companyPath, productName),
  searchProduct: (companyPath: string, productName?: string) =>
    `${storeBase(companyPath, productName)}/pesquisar-produto`,
  searchCategory: (
    companyPath: string,
    productName?: string,
    category?: string,
  ) => {
    const path = `${storeBase(companyPath, productName)}/pesquisar-categoria`;
    if (category === undefined) return path;
    const searchParams = new URLSearchParams({ query: category });
    return `${path}?${searchParams.toString()}`;
  },
};
