export function average(entries, field) {
  if (!entries.length) return null;
  return entries.reduce((sum, entry) => sum + entry[field], 0) / entries.length;
}

export function getCheckInSummary(entries) {
  const last = entries.slice(-5);
  const previous = entries.slice(-10, -5);
  const mood = average(last, "mood");
  return {
    last,
    moodAverage:
      mood === null ? 0 : Math.max(-2, Math.min(2, Math.round(mood))),
    sleepAverage: average(last, "sleepHours"),
    compare(field) {
      if (previous.length < 5) return "Not enough previous check-ins";
      const delta = average(last, field) - average(previous, field);
      return Math.abs(delta) < 0.1
        ? "Same as the previous 5 check-ins"
        : `${delta > 0 ? "Increase" : "Decrease"} from the previous 5 check-ins`;
    },
  };
}

export function canContinueStep(step, draft) {
  if (step === 1) return draft.mood !== null;
  if (step === 2) return draft.feelings.length > 0;
  if (step === 3) return draft.journalEntry.trim().length > 0;
  if (step === 4) return draft.sleepHours !== null;
  return false;
}
