import { checkBotId } from 'botid/server';
import { createTransport } from 'nodemailer';

import parseContact from '@/app/_contact/server/parseContact';
import SITE_LINKS from '@/app/_content/data/siteLinks';
import parseOrder from '@/app/_order/server/parseOrder';

const attempts = new Map<string, number[]>();

/**
 * Validate an incoming form and send one message to the team.
 *
 * @param request - Incoming JSON submission.
 * @param kind - Form that supplies the fields and subject.
 * @returns The status of the submission.
 */
const submitMail = async (request: Request, kind: 'order' | 'contact') => {
  const { isBot } = await checkBotId();

  if (isBot) return new Response(null, { status: 403 });

  const origin = request.headers.get('origin');

  if (
    origin &&
    (!URL.canParse(origin) ||
      (request.headers.get('host') ?? new URL(request.url).host) !==
        new URL(origin).host)
  )
    return new Response(null, { status: 403 });

  if (request.headers.get('content-type') !== 'application/json')
    return new Response(null, { status: 415 });

  const length = Number(request.headers.get('content-length'));

  if (length > 10000) return new Response(null, { status: 413 });

  const data = await request.json().catch(() => null);
  const message = kind === 'order' ? parseOrder(data) : parseContact(data);

  if (!message) return new Response(null, { status: 400 });

  const {
    SMTP_HOST: host,
    SMTP_PORT: port = '465',
    SMTP_USER: user,
    SMTP_PASS: pass,
    SMTP_FROM: from
  } = process.env;

  if (
    process.env.NODE_ENV === 'development' &&
    !host &&
    !user &&
    !pass &&
    !from
  )
    return new Response(null, { status: 204 });

  if (!host || !user || !pass || !from)
    return new Response(null, { status: 503 });

  const key =
    request.headers.get('x-real-ip') ??
    request.headers.get('x-forwarded-for')?.split(',')[0] ??
    'local';

  const now = Date.now();
  const recent = (attempts.get(key) ?? []).filter((time) => now - time < 60000);

  if (recent.length >= 5) return new Response(null, { status: 429 });

  if (attempts.size >= 1000) attempts.clear();

  attempts.set(key, [...recent, now]);

  try {
    const smtp = createTransport({
      host,
      port: Number(port),
      secure: port === '465',
      requireTLS: true,
      auth: { user, pass },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 15000
    });

    const result = await smtp.sendMail({
      ...message,
      from,
      to: SITE_LINKS.email.slice('mailto:'.length),
      subject:
        kind === 'order'
          ? 'Copernicus Beer · Order request'
          : 'Copernicus Beer · Contact'
    });

    if (result.accepted.length) return new Response(null, { status: 201 });

    console.error('SMTP recipient rejected', { kind });
  } catch (error) {
    const { code, command, responseCode } =
      (error as {
        code?: string;
        command?: string;
        responseCode?: number;
      }) ?? {};

    console.error('SMTP delivery failed', {
      kind,
      code: code?.match(/^E[A-Z0-9_]{2,24}$/)?.[0],
      stage: command?.match(
        /^(AUTH|CONN|EHLO|HELO|STARTTLS|MAIL|RCPT|DATA)\b/
      )?.[0],
      status: typeof responseCode === 'number' ? responseCode : undefined
    });
  }

  return new Response(null, { status: 502 });
};

export default submitMail;
