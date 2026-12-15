import { afterEach, beforeEach, expect, it, vi } from 'vitest';

import { POST } from './route';

const send = vi.hoisted(() => vi.fn());
const checkBotId = vi.hoisted(() => vi.fn());

vi.mock('nodemailer', () => ({ createTransport: () => ({ sendMail: send }) }));
vi.mock('botid/server', () => ({ checkBotId }));

const fields = {
  name: 'Example',
  email: 'buyer@example.com',
  pickup: 'Amsterdam',
  adult: 'on',
  comments: 'Friday',
  'ipa-beer': '1',
  'ipa-can': '2',
  zero: '0',
  special: '1'
};

const submit = (changes = {}) =>
  POST(
    new Request('https://example.com/api/order/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...fields, ...changes })
    })
  );

const configure = () => {
  for (const key of ['SMTP_USER', 'SMTP_PASS', 'SMTP_HOST', 'SMTP_FROM'])
    vi.stubEnv(key, 'example');
};

beforeEach(() => {
  checkBotId.mockResolvedValue({ isBot: false });
});

afterEach(() => {
  vi.unstubAllEnvs();
  send.mockReset();
});

it('rejects a bot before it sends mail', async () => {
  configure();
  checkBotId.mockResolvedValue({ isBot: true });
  expect((await submit()).status).toBe(403);
  expect(send).not.toHaveBeenCalled();
});

it.each([
  { adult: '' },
  { pickup: 'Other' },
  { 'ipa-beer': '-1' },
  { zero: '1.2' },
  { special: '101' },
  { email: 'a@example.org\nbcc:other@example.org' },
  { website: 'bot' },
  { 'ipa-beer': '0', 'ipa-can': '0', special: '0' }
])('rejects invalid requests %o', async (changes) => {
  expect((await submit(changes)).status).toBe(400);
  expect(send).not.toHaveBeenCalled();
});

it('rejects a request from another site', async () => {
  const request = new Request('https://example.com/api/order/', {
    method: 'POST',
    headers: {
      origin: 'https://other.example.com',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(fields)
  });

  expect((await POST(request)).status).toBe(403);
});

it('reports missing mail configuration', async () => {
  vi.stubEnv('SMTP_HOST', '');
  expect((await submit()).status).toBe(503);
});

it('sends one request to the fixed inbox with the customer as reply address', async () => {
  configure();
  send.mockResolvedValue({ accepted: ['info@copernicusbeer.xyz'] });
  expect((await submit({ to: 'someone@example.org' })).status).toBe(201);
  expect(send).toHaveBeenCalledExactlyOnceWith(
    expect.objectContaining({
      to: 'info@copernicusbeer.xyz',
      replyTo: fields.email,
      text: expect.stringContaining(
        '1 × IPA (24 bottles)\n2 × IPA (24 cans)\n1 × Devil’s Share (1 bottle)\nTotal: EUR 192.20 (includes EUR 7.20 deposit)'
      )
    })
  );
});

it('reports SMTP failure', async () => {
  configure();
  using log = vi.spyOn(console, 'error').mockImplementation(() => {});
  send.mockRejectedValue(
    Object.assign(new Error('private data'), {
      code: 'EAUTH',
      command: 'AUTH LOGIN',
      responseCode: 535
    })
  );

  expect((await submit()).status).toBe(502);
  expect(log).toHaveBeenCalledWith('SMTP delivery failed', {
    kind: 'order',
    code: 'EAUTH',
    stage: 'AUTH',
    status: 535
  });
});
