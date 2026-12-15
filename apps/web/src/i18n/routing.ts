import { defineRouting } from 'next-intl/routing';

const routing = defineRouting({
  locales: ['nl', 'en'],
  defaultLocale: 'nl',
  localePrefix: 'always',
  localeCookie: {
    name: 'copernicus.locale',
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax'
  }
});

export default routing;
