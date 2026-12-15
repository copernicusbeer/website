import type { MetadataRoute } from 'next';

import routing from '@/i18n/routing';

import slugs from './_seo/data/slugs';
import pageUrls from './_seo/utils/pageUrls';

const sitemap = (): MetadataRoute.Sitemap =>
  slugs.flatMap((slug) => {
    const languages = pageUrls(slug);

    return routing.locales.map((locale) => ({
      url: languages[locale],
      alternates: { languages }
    }));
  });

export default sitemap;
