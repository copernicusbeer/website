import type { Locale } from 'next-intl';
import { getTranslations } from 'next-intl/server';

import OWNER_COUNT from '@/app/_content/data/owners';
import resolvePage from '@/app/_pages/utils/resolvePage';

const getPageCopy = async (locale: Locale, slug: string) => {
  const t = await getTranslations({ locale });

  if (!slug)
    return {
      title: t('Metadata.title', { count: OWNER_COUNT }),
      description: t('Metadata.description')
    };

  if (slug === 'beers')
    return {
      title: t('Beers.title'),
      description: t('Beers.summary')
    };

  const resolved = resolvePage(slug);
  const { page, title } = resolved;

  if (page === 'manifest')
    return { title: t(title), description: t('Manifest.description') };

  if (resolved.page === 'qr' && resolved.entry) {
    const { entry } = resolved;
    const code = t('Metadata.owner', { number: entry.code });
    const question = t(`OwnerQuestions.${entry.defaultOwner}.prompt`)
      .replace(/\s+/g, ' ')
      .trim();
    const excerpt =
      question.length > 138
        ? question.slice(0, 138).replace(/\s+\S*$/, '') + '…'
        : question;

    return {
      title: `${t(title)} · ${code}`,
      description: `${code} · ${excerpt}`
    };
  }

  return {
    title: t(title),
    description:
      page === 'about' || page === 'venues'
        ? t(`Metadata.${page}`)
        : t(`Pages.${page}.intro`)
  };
};

export default getPageCopy;
