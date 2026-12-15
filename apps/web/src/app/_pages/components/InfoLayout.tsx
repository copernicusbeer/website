import type { Locale } from 'next-intl';
import type { ReactNode } from 'react';

import SiteHeader from '@/app/_ui/components/SiteHeader';
import '@/app/_pages/styles/pages.css';

interface Props {
  locale: Locale;
  slug: string;
  children: ReactNode;
}

const InfoLayout = ({ locale, slug, children }: Props) => (
  <>
    <SiteHeader locale={locale} page={slug} />
    <main
      id="main"
      className="info-page mx-auto min-h-dvh max-w-[1900px] px-gutter pt-[clamp(138px,18svh,240px)] pb-20 compact:pt-28 compact:pb-12"
    >
      {children}
    </main>
  </>
);

export default InfoLayout;
