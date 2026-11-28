export interface OrderItemResponse {
  id: string;
  productName: string;
  unitPrice: number;
  quantity: number;
  note?: string | null;
  subtotal: number;
}
