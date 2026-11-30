import type { DayOfWeek } from "./DayOfWeek";

export interface UpdateCategoryRequest {
  categoryId: string;
  name: string;
  availableDays: DayOfWeek[];
  availableFrom: string | null;
  availableUntil: string | null;
}
