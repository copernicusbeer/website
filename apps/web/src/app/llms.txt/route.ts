import slugs from '@/app/_seo/data/slugs';
import getPageCopy from '@/app/_seo/utils/getPageCopy';
import pageUrls from '@/app/_seo/utils/pageUrls';
import routing from '@/i18n/routing';

export const dynamic = 'force-static';

export const GET = async () => {
  const sections = await Promise.all(
    routing.locales.map(async (locale) => {
      const links = await Promise.all(
        slugs.map(async (slug) => {
          const { title, description } = await getPageCopy(locale, slug);

          return `- [${title}](${pageUrls(slug)[locale]}): ${description}`;
        })
      );

      return (
        '## ' +
        (locale === 'nl' ? 'Nederlands' : 'English') +
        '\n\n' +
        links.join('\n')
      );
    })
  );

  return new Response('# Copernicus Beer\n\n' + sections.join('\n\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
};
