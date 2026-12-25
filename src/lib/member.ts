/**
 * Pure helpers for the member app (/app). Kept free of React and Supabase so
 * they can be unit tested (see member.test.ts).
 */

export type RsvpStatus = "going" | "maybe" | "not_going";
export type ScheduleFilter = "all" | "my-sports" | "going";

export const RSVP_OPTIONS: { value: RsvpStatus; label: string }[] = [
  { value: "going", label: "Going" },
  { value: "maybe", label: "Maybe" },
  { value: "not_going", label: "Can't go" },
];

export function rsvpLabel(status: RsvpStatus): string {
  return RSVP_OPTIONS.find((o) => o.value === status)?.label ?? status;
}

/**
 * Turns a Postgres time ("14:05:00" or "14:05") into "2:05 PM".
 * Returns null for empty or malformed input so callers can skip the line.
 */
export function formatTime(value: string | null | undefined): string | null {
  if (!value) return null;
  const match = /^(\d{1,2}):(\d{2})/.exec(value.trim());
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = match[2];
  if (hours > 23 || Number(minutes) > 59) return null;
  const suffix = hours >= 12 ? "PM" : "AM";
  const hour12 = hours % 12 === 0 ? 12 : hours % 12;
  return `${hour12}:${minutes} ${suffix}`;
}

/** "2:00 PM – 3:30 PM", "2:00 PM", or null when neither time is set. */
export function formatTimeRange(start: string | null | undefined, end: string | null | undefined): string | null {
  const s = formatTime(start);
  const e = formatTime(end);
  if (s && e) return `${s} – ${e}`;
  if (s) return s;
  if (e) return `Ends ${e}`;
  return null;
}

export function firstName(fullName: string | null | undefined): string {
  return (fullName ?? "").trim().split(/\s+/)[0] ?? "";
}

export function pluralize(count: number, singular: string, plural = `${singular}s`): string {
  return `${count} ${count === 1 ? singular : plural}`;
}

interface PassengerLike {
  user_id: string;
  status: string | null;
}

/** Riders who hold a seat: anyone whose passenger row isn't cancelled. */
export function seatsTaken(passengers: PassengerLike[]): number {
  return passengers.filter((p) => p.status !== "cancelled").length;
}

export function seatsLeft(seatsTotal: number, passengers: PassengerLike[]): number {
  return Math.max(0, seatsTotal - seatsTaken(passengers));
}

/** Clamp the seat count typed into a form to 1–12, defaulting to 4. */
export function parseSeats(value: string, fallback = 4): number {
  const n = parseInt(value, 10);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(12, Math.max(1, n));
}

interface ScheduleEventLike {
  id: string;
  sport_id: string | null;
}

export function filterSchedule<T extends ScheduleEventLike>(
  events: T[],
  filter: ScheduleFilter,
  rsvps: Record<string, RsvpStatus | undefined>,
  enrolledSportIds: string[],
): T[] {
  return events.filter((e) => {
    if (filter === "going") return rsvps[e.id] === "going";
    if (filter === "my-sports") {
      // Club-wide events (no sport) show for everyone.
      if (!e.sport_id) return true;
      return enrolledSportIds.includes(e.sport_id);
    }
    return true;
  });
}

export interface RideCandidate {
  id: string;
  event_date: string;
  pickup_time: string | null;
}

/**
 * The ride to show as "your next pickup": earliest event date, then earliest
 * pickup time. Rides without a pickup time sort after timed ones that day.
 */
export function pickNextRide<T extends RideCandidate>(rides: T[]): T | null {
  if (rides.length === 0) return null;
  return [...rides].sort((a, b) => {
    const byDate = a.event_date.localeCompare(b.event_date);
    if (byDate !== 0) return byDate;
    if (a.pickup_time && b.pickup_time) return a.pickup_time.localeCompare(b.pickup_time);
    if (a.pickup_time) return -1;
    if (b.pickup_time) return 1;
    return 0;
  })[0];
}

export const MEMBER_NAV = [
  { to: "/app", label: "Home", end: true },
  { to: "/app/schedule", label: "Schedule" },
  { to: "/app/sports", label: "Sports" },
  { to: "/app/rides", label: "Rides" },
  { to: "/app/messages", label: "Messages" },
  { to: "/app/profile", label: "Profile" },
] as const;

/** Browser / VoiceOver page title for a member route. */
export function pageTitleFor(pathname: string): string {
  const clean = pathname.replace(/\/+$/, "") || "/";
  const match = MEMBER_NAV.find((n) => n.to === clean);
  return match ? `${match.label} · SOOSU` : "SOOSU";
}
