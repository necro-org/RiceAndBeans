import api from "@libs/api";
import type { ChangeOnlineSalesStatusRequest } from "../types/ChangeOnlineSalesStatusRequest";

export async function changeOnlineSalesStatus(
  data: ChangeOnlineSalesStatusRequest,
) {
  await api.patch("/companies/change-online-sales-status", data);
}
