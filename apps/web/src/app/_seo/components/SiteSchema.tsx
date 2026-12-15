import type { Locale } from 'next-intl';

import SITE_LINKS from '@/app/_content/data/siteLinks';

import origin from '../data/origin';

const SiteSchema = ({ locale }: { locale: Locale }) => {
  const site = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': origin + '/#website',
    name: 'Copernicus Beer',
    url: origin + '/',
    inLanguage: locale,
    about: {
      '@type': 'Brand',
      name: 'Copernicus Beer',
      logo: origin + '/images/logo.png',
      sameAs: [SITE_LINKS.twitter, SITE_LINKS.telegram]
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(site).replace(/</g, '\\u003c')
      }}
    />
  );
};

export default SiteSchema;
