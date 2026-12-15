import { expect, it } from 'vitest';

import LABEL_CODES from '@/app/_content/data/labelCodes';

import en from '../../../../messages/en.json';
import nl from '../../../../messages/nl.json';

it.each([
  ['en', en],
  ['nl', nl]
] as const)(
  'gives each printed code a distinct discussion prompt in %s',
  (_, messages) => {
    const prompts = LABEL_CODES.map(({ defaultOwner }) =>
      messages.OwnerQuestions[defaultOwner].prompt.trim()
    );

    expect(prompts).not.toContain('');
    expect(new Set(prompts).size).toBe(LABEL_CODES.length);
  }
);
