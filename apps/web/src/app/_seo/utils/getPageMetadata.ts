import type { Metadata } from 'next';
import type { Locale } from 'next-intl';

import origin from '../data/origin';
import getPageCopy from './getPageCopy';
import pageUrls from './pageUrls';

const getPageMetadata = async (
  locale: Locale,
  slug = ''
): Promise<Metadata> => {
  const copy = await getPageCopy(locale, slug);
  const title = slug ? copy.title + ' · Copernicus Beer' : copy.title;
  const { description } = copy;
  const languages = pageUrls(slug);
  const url = languages[locale];
  const images = [
    {
      url: `${origin}/previews/${locale}/${slug || 'home'}.png`,
      width: 1200,
      height: 630,
      alt: title
    }
  ];

  return {
    title,
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      type: 'website',
      siteName: 'Copernicus Beer',
      locale: locale === 'nl' ? 'nl_NL' : 'en_GB',
      title,
      description,
      url,
      images
    },
    twitter: { card: 'summary_large_image', title, description, images },
    robots: {
      index: true,
      follow: true,
      googleBot: { 'max-image-preview': 'large' }
    }
  };
};

export default getPageMetadata;
