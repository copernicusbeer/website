import { hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';

import SiteLayout from '@/app/_ui/components/SiteLayout';
import routing from '@/i18n/routing';

export const dynamicParams = false;

/**
 * Build all pages for each supported language.
 *
 * @returns One route parameter per language.
 */
export const generateStaticParams = () =>
  routing.locales.map((locale) => ({ locale }));

interface Props {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

const Layout = async ({ children, params }: Props) => {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) notFound();

  return <SiteLayout locale={locale}>{children}</SiteLayout>;
};

export default Layout;
