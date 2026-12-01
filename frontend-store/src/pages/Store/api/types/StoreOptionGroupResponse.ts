import type { StoreOptionResponse } from "./StoreOptionResponse";

export interface StoreOptionGroupResponse {
  id: string;
  name: string;
  minSelections: number;
  maxSelections: number;
  options: StoreOptionResponse[];
}
