import { describe, expect, it } from "vitest";
import { average, canContinueStep, getCheckInSummary } from "./moodLogic";

describe("mood check-in rules", () => {
  const blank = {
    mood: null,
    feelings: [],
    journalEntry: "",
    sleepHours: null,
  };
  it("accepts neutral mood and requires a choice or meaningful reflection at each step", () => {
    expect(canContinueStep(1, blank)).toBe(false);
    expect(canContinueStep(1, { ...blank, mood: 0 })).toBe(true);
    expect(canContinueStep(2, blank)).toBe(false);
    expect(canContinueStep(2, { ...blank, feelings: ["Calm"] })).toBe(true);
    expect(canContinueStep(3, { ...blank, journalEntry: "   " })).toBe(false);
    expect(canContinueStep(3, { ...blank, journalEntry: "A quiet day" })).toBe(
      true,
    );
    expect(canContinueStep(4, { ...blank, sleepHours: 1 })).toBe(true);
  });
  it("handles missing data and compares the last five with the previous five", () => {
    expect(average([], "mood")).toBeNull();
    const older = Array.from({ length: 5 }, () => ({
      mood: -1,
      sleepHours: 3.5,
    }));
    const newer = Array.from({ length: 5 }, () => ({
      mood: 1,
      sleepHours: 7.5,
    }));
    const summary = getCheckInSummary([...older, ...newer]);
    expect(summary.moodAverage).toBe(1);
    expect(summary.sleepAverage).toBe(7.5);
    expect(summary.compare("mood")).toBe(
      "Increase from the previous 5 check-ins",
    );
    expect(getCheckInSummary(newer).compare("mood")).toBe(
      "Not enough previous check-ins",
    );
    expect(getCheckInSummary([...newer, ...newer]).compare("sleepHours")).toBe(
      "Same as the previous 5 check-ins",
    );
    expect(getCheckInSummary([...newer, ...older]).compare("mood")).toBe(
      "Decrease from the previous 5 check-ins",
    );
  });
});
