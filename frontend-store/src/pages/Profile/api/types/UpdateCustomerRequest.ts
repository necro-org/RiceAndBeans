export interface UpdateCustomerRequest {
  customerId: string;
  name: string;
  phone?: string | null;
}
