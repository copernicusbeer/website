import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { headers } from 'next/headers';

import LostPage from '@/app/_lost/components/LostPage';
import routing from '@/i18n/routing';

import './globals.css';
import '@/app/_lost/styles/lost.css';

export const metadata: Metadata = {
  title: '404 · Copernicus Beer',
  robots: { index: false }
};

const GlobalNotFound = async () => {
  const requested = (await headers()).get('x-next-intl-locale');
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  return (
    <html lang={locale} data-palette="label">
      <body>
        <LostPage locale={locale} />
      </body>
    </html>
  );
};

export default GlobalNotFound;
