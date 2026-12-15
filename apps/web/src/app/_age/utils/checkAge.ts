/**
 * Check the birth year first. Only the cutoff year needs a full date.
 *
 * @param year - Four digits.
 * @param month - Birth month if requested.
 * @param day - Birth day if requested.
 * @param today - Local calendar date.
 * @returns The next form step or access decision.
 */
const checkAge = (
  year: string,
  month: string,
  day: string,
  today = new Date()
) => {
  const y = Number(year);
  const cutoff = today.getFullYear() - 18;

  if (
    !/^\d{4}$/.test(year) ||
    y < today.getFullYear() - 125 ||
    y > today.getFullYear()
  )
    return 'invalidYear';

  if (y !== cutoff) return y < cutoff ? 'allowed' : 'denied';

  if (!day && !month) return 'birthday';

  const m = Number(month),
    d = Number(day);

  const date = new Date(y, m - 1, d);

  if (
    !/^\d{1,2}$/.test(month) ||
    !/^\d{1,2}$/.test(day) ||
    date.getMonth() !== m - 1 ||
    date.getDate() !== d
  )
    return 'invalidDate';

  return m * 100 + d <= (today.getMonth() + 1) * 100 + today.getDate()
    ? 'allowed'
    : 'denied';
};

export default checkAge;
