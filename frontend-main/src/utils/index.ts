export function formatCurrency(value: number | null | undefined) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value ?? 0);
}

export function createImageFormData(file: File) {
  const formData = new FormData();
  formData.append("file", file);
  return formData;
}
