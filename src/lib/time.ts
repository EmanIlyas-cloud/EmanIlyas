/**
 * Time-zone arithmetic for the booking engine.
 *
 * Absolute instants are stored in UTC; the clinic publishes availability in its
 * own local time ("09:00 – 19:00"). These helpers convert between the two using
 * only `Intl`, so there is no bundled tz database and DST transitions are handled
 * by the platform.
 */

export const CLINIC_TIME_ZONE = "America/New_York";

export const WEEKDAY_LABELS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

/** Wall-clock fields of `date` as observed in `timeZone`. */
export function zonedParts(date: Date, timeZone = CLINIC_TIME_ZONE) {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour12: false,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    weekday: "short",
  });

  const map: Record<string, string> = {};
  for (const part of formatter.formatToParts(date)) {
    if (part.type !== "literal") map[part.type] = part.value;
  }

  // `hour12: false` renders midnight as "24" in some ICU versions.
  const hour = Number(map.hour) % 24;
  const weekdayIndex = WEEKDAY_LABELS.findIndex((label) => label.startsWith(map.weekday ?? ""));

  return {
    year: Number(map.year),
    month: Number(map.month),
    day: Number(map.day),
    hour,
    minute: Number(map.minute),
    second: Number(map.second),
    weekday: weekdayIndex === -1 ? date.getUTCDay() : weekdayIndex,
  };
}

/** Milliseconds by which `timeZone` leads UTC at `date`. */
export function zoneOffsetMs(date: Date, timeZone = CLINIC_TIME_ZONE): number {
  const parts = zonedParts(date, timeZone);
  const asUtc = Date.UTC(
    parts.year,
    parts.month - 1,
    parts.day,
    parts.hour,
    parts.minute,
    parts.second,
  );
  return asUtc - date.getTime();
}

/**
 * Converts a wall-clock time in `timeZone` to the corresponding UTC instant.
 *
 * The offset is resolved twice so that times near a DST change still land on the
 * correct instant: the first pass uses the offset at the naive timestamp, the
 * second corrects it using the offset actually in force at the result.
 */
export function zonedToUtc(
  {
    year,
    month,
    day,
    hour,
    minute,
  }: { year: number; month: number; day: number; hour: number; minute: number },
  timeZone = CLINIC_TIME_ZONE,
): Date {
  const naive = Date.UTC(year, month - 1, day, hour, minute);
  let result = new Date(naive - zoneOffsetMs(new Date(naive), timeZone));
  result = new Date(naive - zoneOffsetMs(result, timeZone));
  return result;
}

/** Parses "HH:mm". Returns null when malformed or out of range. */
export function parseTimeOfDay(value: string): { hour: number; minute: number } | null {
  const match = /^(\d{1,2}):(\d{2})$/.exec(value.trim());
  if (!match) return null;

  const hour = Number(match[1]);
  const minute = Number(match[2]);
  if (hour < 0 || hour > 23 || minute < 0 || minute > 59) return null;

  return { hour, minute };
}

export function minutesOfDay(value: string): number | null {
  const parsed = parseTimeOfDay(value);
  return parsed ? parsed.hour * 60 + parsed.minute : null;
}

export function formatTimeOfDay(minutes: number): string {
  const hour = Math.floor(minutes / 60) % 24;
  const minute = minutes % 60;
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

/** Parses "YYYY-MM-DD" into calendar fields without any time-zone shift. */
export function parseIsoDate(value: string): { year: number; month: number; day: number } | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;

  // Reject impossible dates such as 2026-02-31, which Date would roll forward.
  const probe = new Date(Date.UTC(year, month - 1, day));
  if (probe.getUTCMonth() !== month - 1 || probe.getUTCDate() !== day) return null;

  return { year, month, day };
}

export function toIsoDate(date: Date, timeZone = CLINIC_TIME_ZONE): string {
  const { year, month, day } = zonedParts(date, timeZone);
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

/** Formats an instant in clinic-local time, for emails and confirmations. */
export function formatInZone(
  date: Date,
  options: Intl.DateTimeFormatOptions = {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  },
  timeZone = CLINIC_TIME_ZONE,
): string {
  return new Intl.DateTimeFormat("en-US", { ...options, timeZone }).format(date);
}

export function addDays(date: Date, days: number): Date {
  return new Date(date.getTime() + days * 86_400_000);
}

export function addMinutes(date: Date, minutes: number): Date {
  return new Date(date.getTime() + minutes * 60_000);
}

export function startOfDayInZone(date: Date, timeZone = CLINIC_TIME_ZONE): Date {
  const { year, month, day } = zonedParts(date, timeZone);
  return zonedToUtc({ year, month, day, hour: 0, minute: 0 }, timeZone);
}

export function endOfDayInZone(date: Date, timeZone = CLINIC_TIME_ZONE): Date {
  return addMinutes(startOfDayInZone(date, timeZone), 24 * 60);
}

/** Half-open interval overlap: touching boundaries do not count as a clash. */
export function overlaps(a: { start: Date; end: Date }, b: { start: Date; end: Date }): boolean {
  return a.start < b.end && b.start < a.end;
}
