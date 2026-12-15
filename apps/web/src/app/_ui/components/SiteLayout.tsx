import { type Locale, NextIntlClientProvider } from 'next-intl';

import '@/app/globals.css';
import '@/app/_landing/styles/story.css';
import '@/app/_landing/styles/label.css';
import { getMessages } from 'next-intl/server';
import type { ReactNode } from 'react';

import AgeGate from '@/app/_age/components/AgeGate';
import SiteSchema from '@/app/_seo/components/SiteSchema';
import Anchor from '@/app/_ui/components/Anchor';

import OrbitPrint from './OrbitPrint';
import SiteFooter from './SiteFooter';

interface Props {
  locale: Locale;
  children: ReactNode;
}

const SiteLayout = async ({ locale, children }: Props) => {
  const { Age, Scene } = await getMessages({ locale });

  return (
    <html lang={locale} data-palette="label" data-scroll-behavior="smooth">
      <body>
        <SiteSchema locale={locale} />
        <NextIntlClientProvider locale={locale} messages={{ Age }}>
          <AgeGate locale={locale} art={<OrbitPrint moon={false} />}>
            <Anchor className="skip" href="#main">
              {Scene.skip}
            </Anchor>
            {children}
            <SiteFooter locale={locale} />
          </AgeGate>
        </NextIntlClientProvider>
      </body>
    </html>
  );
};

export default SiteLayout;
