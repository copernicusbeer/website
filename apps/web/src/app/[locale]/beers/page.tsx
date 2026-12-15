import type { Locale } from 'next-intl';

import BeersPage from '@/app/_beers/components/BeersPage';
import getPageMetadata from '@/app/_seo/utils/getPageMetadata';

interface Props {
  params: Promise<{ locale: Locale }>;
}

/**
 * Describe the current range in the route language.
 *
 * @param props - Static language parameters.
 * @returns The translated title and summary.
 */
export const generateMetadata = async ({ params }: Props) => {
  const { locale } = await params;

  return getPageMetadata(locale, 'beers');
};

const Beers = async ({ params }: Props) => {
  const { locale } = await params;

  return <BeersPage locale={locale} />;
};

export default Beers;
