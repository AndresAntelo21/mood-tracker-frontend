export const dateText = (date, options) =>
  new Date(date).toLocaleDateString("en-US", options);
export const emptyDates = () =>
  Array.from({ length: 11 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - 10 + i);
    return d;
  });
export const localDate = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
