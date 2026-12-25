import { describe, expect, it } from "vitest";
import {
  filterSchedule,
  firstName,
  formatTime,
  formatTimeRange,
  pageTitleFor,
  parseSeats,
  pickNextRide,
  pluralize,
  rsvpLabel,
  seatsLeft,
  seatsTaken,
} from "./member";

describe("formatTime", () => {
  it("turns Postgres times into 12-hour times", () => {
    expect(formatTime("14:05:00")).toBe("2:05 PM");
    expect(formatTime("09:30")).toBe("9:30 AM");
    expect(formatTime("00:00:00")).toBe("12:00 AM");
    expect(formatTime("12:15:00")).toBe("12:15 PM");
  });

  it("returns null for empty or bad values", () => {
    expect(formatTime(null)).toBeNull();
    expect(formatTime(undefined)).toBeNull();
    expect(formatTime("")).toBeNull();
    expect(formatTime("noon")).toBeNull();
    expect(formatTime("25:00")).toBeNull();
  });
});

describe("formatTimeRange", () => {
  it("joins start and end", () => {
    expect(formatTimeRange("18:00:00", "19:30:00")).toBe("6:00 PM – 7:30 PM");
  });
  it("handles a missing side", () => {
    expect(formatTimeRange("18:00:00", null)).toBe("6:00 PM");
    expect(formatTimeRange(null, "19:30:00")).toBe("Ends 7:30 PM");
    expect(formatTimeRange(null, null)).toBeNull();
  });
});

describe("small text helpers", () => {
  it("firstName", () => {
    expect(firstName("Jordan Lee")).toBe("Jordan");
    expect(firstName("  Sam  ")).toBe("Sam");
    expect(firstName(null)).toBe("");
  });
  it("pluralize", () => {
    expect(pluralize(1, "seat")).toBe("1 seat");
    expect(pluralize(0, "seat")).toBe("0 seats");
    expect(pluralize(3, "club announcement")).toBe("3 club announcements");
  });
  it("rsvpLabel", () => {
    expect(rsvpLabel("going")).toBe("Going");
    expect(rsvpLabel("not_going")).toBe("Can't go");
  });
  it("pageTitleFor", () => {
    expect(pageTitleFor("/app")).toBe("Home · SOOSU");
    expect(pageTitleFor("/app/rides/")).toBe("Rides · SOOSU");
    expect(pageTitleFor("/somewhere")).toBe("SOOSU");
  });
});

describe("ride seats", () => {
  const passengers = [
    { user_id: "a", status: "confirmed" },
    { user_id: "b", status: "requested" },
    { user_id: "c", status: "cancelled" },
  ];

  it("counts everyone who hasn't cancelled", () => {
    expect(seatsTaken(passengers)).toBe(2);
    expect(seatsLeft(4, passengers)).toBe(2);
  });

  it("never goes below zero", () => {
    expect(seatsLeft(1, passengers)).toBe(0);
  });

  it("parseSeats clamps to 1–12", () => {
    expect(parseSeats("3")).toBe(3);
    expect(parseSeats("0")).toBe(1);
    expect(parseSeats("40")).toBe(12);
    expect(parseSeats("")).toBe(4);
    expect(parseSeats("abc", 5)).toBe(5);
  });
});

describe("filterSchedule", () => {
  const events = [
    { id: "1", sport_id: "bball" },
    { id: "2", sport_id: "swim" },
    { id: "3", sport_id: null },
  ];

  it("all shows everything", () => {
    expect(filterSchedule(events, "all", {}, []).map((e) => e.id)).toEqual(["1", "2", "3"]);
  });

  it("my-sports keeps enrolled sports and club-wide events", () => {
    expect(filterSchedule(events, "my-sports", {}, ["bball"]).map((e) => e.id)).toEqual(["1", "3"]);
  });

  it("going only keeps events RSVP'd going", () => {
    const rsvps = { "1": "maybe", "2": "going" } as const;
    expect(filterSchedule(events, "going", rsvps, []).map((e) => e.id)).toEqual(["2"]);
  });
});

describe("pickNextRide", () => {
  it("returns null with no rides", () => {
    expect(pickNextRide([])).toBeNull();
  });

  it("picks the earliest date, then the earliest pickup time", () => {
    const rides = [
      { id: "later-day", event_date: "2027-01-12", pickup_time: "08:00:00" },
      { id: "untimed", event_date: "2027-01-10", pickup_time: null },
      { id: "late", event_date: "2027-01-10", pickup_time: "17:00:00" },
      { id: "early", event_date: "2027-01-10", pickup_time: "09:00:00" },
    ];
    expect(pickNextRide(rides)?.id).toBe("early");
  });
});
