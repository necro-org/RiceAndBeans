import type { CategoryResponse } from "../api/types/CategoryResponse";
import { weekDays } from "./weekDays";

function toHourMinute(time: string) {
  return time.slice(0, 5);
}

export function formatAvailability(category: CategoryResponse) {
  const days =
    category.availableDays.length === 0 ||
    category.availableDays.length === weekDays.length
      ? "Todos os dias"
      : weekDays
          .filter((day) => category.availableDays.includes(day.value))
          .map((day) => day.label)
          .join(", ");

  const hours =
    category.availableFrom && category.availableUntil
      ? `${toHourMinute(category.availableFrom)} às ${toHourMinute(category.availableUntil)}`
      : "o dia todo";

  return `${days} · ${hours}`;
}
