import type { DayOfWeek } from "./DayOfWeek";

export interface CategoryResponse {
  id: string;
  name: string;
  availableDays: DayOfWeek[];
  availableFrom?: string | null;
  availableUntil?: string | null;
}
