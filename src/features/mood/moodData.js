export const moods = {
  "-2": ["Very Sad", "very-sad", "#ff9b99"],
  "-1": ["Sad", "sad", "#b8b1ff"],
  0: ["Neutral", "neutral", "#89caff"],
  1: ["Happy", "happy", "#89e780"],
  2: ["Very Happy", "very-happy", "#ffc97c"],
};
export const sleepLabel = (n) =>
  n >= 9
    ? "9+ hours"
    : n >= 7
      ? "7-8 hours"
      : n >= 5
        ? "5-6 hours"
        : n >= 3
          ? "3-4 hours"
          : "0-2 hours";
export const tags = [
  "Joyful",
  "Down",
  "Anxious",
  "Calm",
  "Excited",
  "Frustrated",
  "Lonely",
  "Grateful",
  "Overwhelmed",
  "Motivated",
  "Irritable",
  "Peaceful",
  "Tired",
  "Hopeful",
  "Confident",
  "Stressed",
  "Content",
  "Disappointed",
  "Optimistic",
  "Restless",
];
