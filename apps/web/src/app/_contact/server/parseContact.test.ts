import { expect, it } from 'vitest';

import parseContact from './parseContact';

const request = {
  name: 'Guest',
  email: 'guest@example.com',
  message: ' Can we serve your IPA? '
};

it('prepares a message for a direct reply', () => {
  expect(parseContact(request)).toEqual({
    replyTo: request.email,
    text: 'Name: Guest\nEmail: guest@example.com\n\nCan we serve your IPA?'
  });
});

it.each([
  { message: ' ' },
  { message: 'x'.repeat(2001) },
  { email: 'invalid' },
  { name: ' ' },
  { website: 'bot' }
])('rejects invalid contact data', (change) => {
  expect(parseContact({ ...request, ...change })).toBeNull();
});
