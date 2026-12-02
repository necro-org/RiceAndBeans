import type { GetStoreProductResponse } from "./GetStoreProductResponse";
import type { PaymentMethod } from "./PaymentMethod";
import type { StoreOpeningHourResponse } from "./StoreOpeningHourResponse";

export interface GetStoreDataResponse {
  id: string;
  name: string;
  description?: string | null;
  urlImage?: string | null;
  isOpen: boolean;
  deliveryEnabled: boolean;
  deliveryEstimate?: string | null;
  acceptedPaymentMethods: PaymentMethod[];
  openingHours: StoreOpeningHourResponse[];
  products: GetStoreProductResponse[];
}
