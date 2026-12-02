import api from "@libs/api";
import type { UpdateDeliverySettingsRequest } from "../types/UpdateDeliverySettingsRequest";

export async function updateDeliverySettings(
  data: UpdateDeliverySettingsRequest,
) {
  await api.put("/companies/update-delivery-settings", data);
}
