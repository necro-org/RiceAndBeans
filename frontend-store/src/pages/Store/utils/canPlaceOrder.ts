import type { GetStoreDataResponse } from "../api/types/GetStoreDataResponse";

export function canPlaceOrder(store?: GetStoreDataResponse) {
  if (!store) return true;

  return !!store.table || store.isOpen;
}
