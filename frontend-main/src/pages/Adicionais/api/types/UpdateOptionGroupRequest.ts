import type { OptionRequest } from "./OptionRequest";

export interface UpdateOptionGroupRequest {
  optionGroupId: string;
  name: string;
  minSelections: number;
  maxSelections: number;
  options: OptionRequest[];
}
