import type { PaymentMethod } from "../api/types/PaymentMethod";

export const paymentMethods: { value: PaymentMethod; label: string }[] = [
  { value: "Pix", label: "Pix" },
  { value: "CreditCard", label: "Cartão de crédito" },
  { value: "DebitCard", label: "Cartão de débito" },
  { value: "Cash", label: "Dinheiro" },
  { value: "MealVoucher", label: "Vale-refeição" },
];
