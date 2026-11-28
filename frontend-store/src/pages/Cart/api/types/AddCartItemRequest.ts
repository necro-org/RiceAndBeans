export interface AddCartItemRequest {
  customerId: string;
  productId: string;
  quantity: number;
  note?: string | null;
}
