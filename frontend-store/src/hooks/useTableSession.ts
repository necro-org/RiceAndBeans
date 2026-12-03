import { useSearchParams } from "react-router";

import { parseTableId, tableQueryParam } from "@libs/tableParam";

export function useTableSession() {
  const [searchParams] = useSearchParams();

  return { tableId: parseTableId(searchParams.get(tableQueryParam)) };
}
