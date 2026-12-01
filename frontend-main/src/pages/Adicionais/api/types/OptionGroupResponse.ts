import type { OptionResponse } from "./OptionResponse";

export interface OptionGroupResponse {
  id: string;
  name: string;
  minSelections: number;
  maxSelections: number;
  options: OptionResponse[];
}
