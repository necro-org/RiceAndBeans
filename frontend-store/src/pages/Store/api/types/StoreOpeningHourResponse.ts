import type { DayOfWeek } from "./DayOfWeek";

export interface StoreOpeningHourResponse {
  dayOfWeek: DayOfWeek;
  opensAt: string;
  closesAt: string;
}
