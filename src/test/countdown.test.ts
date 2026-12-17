import { describe, expect, it } from "vitest";

import { timeLeft } from "@/lib/countdown";

const wedding = new Date("2027-01-01T10:30:00+05:30");

describe("timeLeft", () => {
  it("counts days, hours, minutes and seconds to the wedding", () => {
    const now = new Date("2026-12-30T08:15:20+05:30");
    expect(timeLeft(wedding, now)).toEqual({ days: 2, hours: 2, minutes: 14, seconds: 40 });
  });

  it("stays at zero after the wedding has started", () => {
    const now = new Date("2027-01-02T00:00:00+05:30");
    expect(timeLeft(wedding, now)).toEqual({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  });
});
