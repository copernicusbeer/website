import { expect, it } from 'vitest';

import twMerge from './twMerge';

it('keeps the color when the text size changes', () => {
  expect(twMerge('text-copy text-cap', 'text-lead')).toBe('text-cap text-lead');
});

it('keeps compact spacing when the default changes', () => {
  expect(
    twMerge('px-gutter py-editorial compact:py-8', 'px-4 py-section')
  ).toBe('compact:py-8 px-4 py-section');
});
