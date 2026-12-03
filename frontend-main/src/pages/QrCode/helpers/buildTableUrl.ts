export const tableQueryParam = "mesa";

export function buildTableUrl(storeUrl: string, tableId: string) {
  const params = new URLSearchParams({ [tableQueryParam]: tableId });
  return `${storeUrl}?${params.toString()}`;
}
