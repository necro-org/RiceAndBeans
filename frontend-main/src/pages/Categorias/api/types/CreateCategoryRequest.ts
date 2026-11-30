import type { DayOfWeek } from "./DayOfWeek";

export interface CreateCategoryRequest {
  name: string;
  availableDays: DayOfWeek[];
  availableFrom: string | null;
  availableUntil: string | null;
}
