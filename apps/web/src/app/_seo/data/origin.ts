const domain =
  process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
const url = new URL(
  process.env.SITE_URL?.trim() ||
    (domain ? `https://${domain}` : 'http://localhost:3000')
);

if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password)
  throw new Error('Use an HTTP or HTTPS site URL without credentials.');

const origin = url.origin;

export default origin;
