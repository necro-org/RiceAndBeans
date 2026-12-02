import type { DayOfWeek } from "../api/types/DayOfWeek";
import type { StoreOpeningHourResponse } from "../api/types/StoreOpeningHourResponse";

function toHourMinute(time: string) {
  return time.slice(0, 5);
}

export function formatOpeningHoursOfDay(
  openingHours: StoreOpeningHourResponse[],
  dayOfWeek: DayOfWeek,
) {
  const hours = openingHours.filter((hour) => hour.dayOfWeek === dayOfWeek);

  if (hours.length === 0) return "Fechado";

  return hours
    .map(
      (hour) =>
        `${toHourMinute(hour.opensAt)} às ${toHourMinute(hour.closesAt)}`,
    )
    .join(", ");
}
