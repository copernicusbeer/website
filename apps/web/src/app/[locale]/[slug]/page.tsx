import type { Locale } from 'next-intl';

import InfoPage from '@/app/_pages/components/InfoPage';
import paths from '@/app/_pages/data/paths';
import getPageMetadata from '@/app/_seo/utils/getPageMetadata';

export const dynamicParams = false;

/**
 * List all localized information and label pages.
 *
 * @returns The static routes.
 */
export const generateStaticParams = () =>
  paths
    .filter((slug) => slug !== 'order' && slug !== 'contact')
    .map((slug) => ({ slug }));

interface Props {
  params: Promise<{ locale: Locale; slug: string }>;
}

/**
 * Set the page title in the route language.
 *
 * @param props - Static URL parameters.
 * @returns The page metadata.
 */
export const generateMetadata = async ({ params }: Props) => {
  const { locale, slug } = await params;

  return getPageMetadata(locale, slug);
};

const Page = async ({ params }: Props) => <InfoPage {...await params} />;

export default Page;
