import api from "@libs/api";

export async function deleteProduct(productId: string) {
  await api.delete("/products/remove", { data: { productId } });
}
