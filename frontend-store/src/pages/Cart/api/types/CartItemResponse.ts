export interface CartItemResponse {
  id: string;
  productId: string;
  productName: string;
  unitPrice: number;
  urlImage?: string | null;
  quantity: number;
  note?: string | null;
  subtotal: number;
}
