export function toApiTime(time: string | null | undefined) {
  return time ? `${time}:00` : null;
}
