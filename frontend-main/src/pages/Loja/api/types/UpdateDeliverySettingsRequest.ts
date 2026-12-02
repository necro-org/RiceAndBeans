import type { OpeningHourRequest } from "./OpeningHourRequest";
import type { PaymentMethod } from "./PaymentMethod";

export interface UpdateDeliverySettingsRequest {
  deliveryEnabled: boolean;
  deliveryEstimate?: string | null;
  acceptedPaymentMethods: PaymentMethod[];
  openingHours: OpeningHourRequest[];
}
