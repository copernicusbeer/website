import type { Locale } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';

import AboutPage from '@/app/_about/components/AboutPage';
import ManifestPage from '@/app/_manifest/components/ManifestPage';
import OwnerPage from '@/app/_owners/components/OwnerPage';
import pages from '@/app/_pages/data/pages';
import resolvePage from '@/app/_pages/utils/resolvePage';
import TextLink from '@/app/_ui/components/TextLink';
import VenuesPage from '@/app/_venues/components/VenuesPage';

import InfoHero from './InfoHero';
import InfoLayout from './InfoLayout';
import PolicySections from './PolicySections';

interface Props {
  locale: Locale;
  slug: string;
}

const InfoPage = async ({ locale, slug }: Props) => {
  const resolved = resolvePage(slug);
  const { page } = resolved;

  if (page === 'venues') return <VenuesPage locale={locale} />;

  if (page === 'manifest') return <ManifestPage locale={locale} />;

  if (page === 'about') return <AboutPage locale={locale} />;

  if (page === 'qr')
    return <OwnerPage locale={locale} entry={resolved.entry} />;

  if (page === 'order' || page === 'contact') notFound();

  const t = await getTranslations({ locale });
  const home = `/${locale}/`;

  return (
    <InfoLayout locale={locale} slug={slug}>
      <InfoHero locale={locale} page={page} />
      <PolicySections locale={locale} slug={page} />
      <div className="mt-12 flex flex-wrap items-center justify-between gap-6 text-lg font-bold compact:text-base">
        <TextLink direction="left" href={home + 'beers/'}>
          {t('Beers.title')}
        </TextLink>
        <TextLink href={home + pages[page].next + '/'}>
          {t(`Pages.${pages[page].next}.title`)}
        </TextLink>
      </div>
    </InfoLayout>
  );
};

export default InfoPage;
