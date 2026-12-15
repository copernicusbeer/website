import type { Locale } from 'next-intl';

import LandingPage from '@/app/_landing/components/LandingPage';
import getPageMetadata from '@/app/_seo/utils/getPageMetadata';

interface Props {
  params: Promise<{ locale: Locale }>;
}

/**
 * Set the home page title and description.
 *
 * @param props - Static language parameters.
 * @returns The translated metadata.
 */
export const generateMetadata = async ({ params }: Props) =>
  getPageMetadata((await params).locale);

const Home = async ({ params }: Props) => {
  const { locale } = await params;

  return <LandingPage locale={locale} />;
};

export default Home;
