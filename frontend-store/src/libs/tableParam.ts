export const tableQueryParam = "mesa";

const uuidPattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function parseTableId(value: string | null) {
  return value && uuidPattern.test(value) ? value : null;
}

export function withTableParam(path: string, tableId: string | null) {
  if (!tableId) return path;

  const separator = path.includes("?") ? "&" : "?";
  const params = new URLSearchParams({ [tableQueryParam]: tableId });

  return `${path}${separator}${params.toString()}`;
}
