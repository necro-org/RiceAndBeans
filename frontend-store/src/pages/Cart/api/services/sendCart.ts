import api from "@libs/api";
import type { SendCartRequest } from "../types/SendCartRequest";

export async function sendCart(data: SendCartRequest) {
  await api.post("/cart/send", data);
}
