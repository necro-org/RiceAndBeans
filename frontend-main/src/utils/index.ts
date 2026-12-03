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

export function formatTime(value: string) {
  return new Date(value).toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatElapsed(value: string, now: number) {
  const minutes = Math.max(
    0,
    Math.floor((now - new Date(value).getTime()) / 60_000),
  );

  if (minutes < 1) return "agora";
  if (minutes < 60) return `há ${minutes} min`;

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  return remainingMinutes
    ? `há ${hours}h ${remainingMinutes}min`
    : `há ${hours}h`;
}

export function formatPhone(value: string | null | undefined) {
  if (!value) return "";

  const digits = value.replace(/\D/g, "");

  if (digits.length !== 11) return value;

  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function startOfDay(date: Date) {
  const day = new Date(date);
  day.setHours(0, 0, 0, 0);
  return day;
}

export function addDays(date: Date, days: number) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

export function getDayPeriod(date: Date) {
  const start = startOfDay(date);
  return {
    startDate: start.toISOString(),
    endDate: addDays(start, 1).toISOString(),
  };
}

export function toDateInputValue(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function fromDateInputValue(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function formatPercentChange(current: number, previous: number) {
  if (!previous) return null;
  return Math.round(((current - previous) / previous) * 100);
}

export function pluralize(count: number, singular: string, plural: string) {
  return `${count} ${count === 1 ? singular : plural}`;
}

interface IngredientChange {
  name: string;
  defaultQuantity: number;
  quantity: number;
}

export function formatIngredientChanges(ingredients: IngredientChange[]) {
  const removed = ingredients
    .filter((ingredient) => ingredient.quantity === 0)
    .map((ingredient) => ingredient.name);

  const reduced = ingredients
    .filter((ingredient) => ingredient.quantity > 0)
    .map(
      (ingredient) =>
        `${ingredient.name} (${ingredient.quantity} de ${ingredient.defaultQuantity})`,
    );

  return [
    ...(removed.length > 0 ? [`SEM: ${removed.join(", ")}`] : []),
    ...(reduced.length > 0 ? [`MENOS: ${reduced.join(", ")}`] : []),
  ];
}

interface SelectedOption {
  groupName: string;
  optionName: string;
  quantity: number;
}

export function formatSelectedOptions(options: SelectedOption[]) {
  const groups = new Map<string, string[]>();

  for (const option of options) {
    const label =
      option.quantity > 1
        ? `${option.quantity}x ${option.optionName}`
        : option.optionName;
    groups.set(option.groupName, [
      ...(groups.get(option.groupName) ?? []),
      label,
    ]);
  }

  return [...groups].map(
    ([groupName, labels]) => `${groupName}: ${labels.join(", ")}`,
  );
}

export function formatTableName(name: string) {
  return /^mesa(\s|$)/i.test(name.trim()) ? name : `Mesa ${name}`;
}
