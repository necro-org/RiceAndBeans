import api from "@libs/api";

export async function sendCart(customerId: string) {
  await api.post("/cart/send", { customerId });
}
