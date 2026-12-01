import type { OptionRequest } from "./OptionRequest";

export interface CreateOptionGroupRequest {
  name: string;
  minSelections: number;
  maxSelections: number;
  options: OptionRequest[];
}
