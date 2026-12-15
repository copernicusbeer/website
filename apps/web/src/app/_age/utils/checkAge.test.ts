import { expect, it } from 'vitest';

import checkAge from './checkAge';

it.each([
  ['1999', '', '', 'allowed'],
  ['2010', '', '', 'denied'],
  ['2008', '', '', 'birthday'],
  ['2008', '12', '15', 'allowed'],
  ['2008', '12', '16', 'denied'],
  ['2008', '02', '29', 'allowed'],
  ['2008', '02', '30', 'invalidDate'],
  ['2008', '13', '01', 'invalidDate'],
  ['2008', '0', '15', 'invalidDate'],
  ['2008', '4', '', 'invalidDate'],
  ['2030', '', '', 'invalidYear'],
  ['0000', '', '', 'invalidYear'],
  ['200', '', '', 'invalidYear']
])('checks %s-%s-%s', (year, month, day, result) => {
  expect(checkAge(year, month, day, new Date(2026, 11, 15))).toBe(result);
});
