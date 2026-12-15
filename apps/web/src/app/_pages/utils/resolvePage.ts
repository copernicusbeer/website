import { notFound } from 'next/navigation';

import LABEL_CODES from '@/app/_content/data/labelCodes';
import pages from '@/app/_pages/data/pages';

/**
 * Select the same content and title for localized and historical routes.
 *
 * @param slug - The canonical page name.
 * @returns The page name, title key and optional label.
 */
const resolvePage = (slug: string) => {
  if (slug === 'manifest')
    return { page: slug, title: 'Manifest.title' } as const;

  if (slug === 'about')
    return { page: slug, title: 'Navigation.about' } as const;

  const entry = LABEL_CODES.find(({ code }) => slug === 'qr' + code);

  if (entry || slug === 'qr')
    return {
      page: 'qr',
      entry,
      title: entry
        ? (`OwnerQuestions.${entry.defaultOwner}.title` as const)
        : 'Pages.qr.title'
    } as const;

  if (!Object.hasOwn(pages, slug)) notFound();

  const page = slug as keyof typeof pages;

  return { page, title: `Pages.${page}.title` } as const;
};

export default resolvePage;
