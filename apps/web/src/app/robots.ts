import type { MetadataRoute } from 'next';

import origin from './_seo/data/origin';

const robots = (): MetadataRoute.Robots => ({
  rules: { userAgent: '*', allow: '/', disallow: '/api/' },
  sitemap: origin + '/sitemap.xml'
});

export default robots;
