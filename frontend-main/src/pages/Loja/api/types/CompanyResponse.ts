import type { OpeningHourResponse } from "./OpeningHourResponse";
import type { PaymentMethod } from "./PaymentMethod";

export interface CompanyResponse {
  name: string;
  description?: string | null;
  path: string;
  urlImage?: string | null;
  deliveryEnabled: boolean;
  deliveryEstimate?: string | null;
  acceptedPaymentMethods: PaymentMethod[];
  onlineSalesPaused: boolean;
  openingHours: OpeningHourResponse[];
}
