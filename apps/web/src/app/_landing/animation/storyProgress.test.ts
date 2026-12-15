import { expect, it } from 'vitest';

import storyProgress from './storyProgress';

const chapters = [
  { top: 0, height: 520 },
  { top: 520, height: 560 },
  { top: 1080, height: 560 }
];

it.each([
  [-24, 0, 0, 0],
  [260, 0, 0.5, 0],
  [520, 1, 1, 0],
  [660, 1, 1.25, 0],
  [1080, 2, 2, 0],
  [1170, 2, 2, 90]
])(
  'keeps the story aligned at scroll position %i',
  (scroll, i, phase, footerOffset) => {
    expect(storyProgress(chapters, scroll)).toEqual({ i, phase, footerOffset });
  }
);
