export interface UpdateCartItemRequest {
  customerId: string;
  cartItemId: string;
  quantity: number;
  note?: string | null;
}
