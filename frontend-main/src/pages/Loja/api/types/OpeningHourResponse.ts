import type { DayOfWeek } from "@pages/Categorias/api/types/DayOfWeek";

export interface OpeningHourResponse {
  dayOfWeek: DayOfWeek;
  opensAt: string;
  closesAt: string;
}
