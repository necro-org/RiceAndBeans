import type { DayOfWeek } from "@pages/Categorias/api/types/DayOfWeek";

export interface OpeningHourRequest {
  dayOfWeek: DayOfWeek;
  opensAt: string;
  closesAt: string;
}
