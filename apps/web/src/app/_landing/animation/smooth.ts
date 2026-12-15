/**
 * Ease a scroll interval and hold its endpoints.
 *
 * @param value - Progress relative to the interval.
 * @returns An eased fraction.
 */
const smooth = (value: number) => {
  const x = Math.min(1, Math.max(0, value));

  return x * x * (3 - 2 * x);
};

export default smooth;
