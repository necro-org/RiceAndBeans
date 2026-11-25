export interface ProductResponse {
  id: string;
  name: string;
  description?: string | null;
  price: number;
  categoryName?: string | null;
}
