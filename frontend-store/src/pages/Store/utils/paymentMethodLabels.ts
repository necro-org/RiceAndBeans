import type { PaymentMethod } from "../api/types/PaymentMethod";

export const paymentMethodLabels: Record<PaymentMethod, string> = {
  Pix: "Pix",
  CreditCard: "Crédito",
  DebitCard: "Débito",
  Cash: "Dinheiro",
  MealVoucher: "Vale-refeição",
};
