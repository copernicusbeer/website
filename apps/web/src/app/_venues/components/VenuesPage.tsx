import type { Locale } from 'next-intl';
import { getTranslations } from 'next-intl/server';

import ItemListSchema from '@/app/_seo/components/ItemListSchema';
import SiteHeader from '@/app/_ui/components/SiteHeader';
import towns from '@/app/_venues/data/towns';

import VenueMap from './VenueMap';
import '@/app/_venues/styles/venues.css';

const VenuesPage = async ({ locale }: { locale: Locale }) => {
  const t = await getTranslations({ locale });
  const title = t('Pages.venues.title');

  return (
    <>
      <ItemListSchema
        name={title}
        items={towns.flatMap((town) =>
          town.venues.map(({ name, address, website }) => ({
            name,
            address: address + ' ' + town.name,
            url: website
          }))
        )}
      />
      <SiteHeader locale={locale} page="venues" />
      <main
        id="main"
        className="venue-page mx-auto grid min-h-dvh max-w-[1740px] items-center overflow-x-clip"
      >
        <VenueMap
          copy={{
            join: t('Pages.venues.join'),
            invite: t('Pages.venues.invite'),
            actionContact: t('Pages.venues.actionContact'),
            contact: '/' + locale + '/contact/',
            country: t('Pages.venues.label'),
            back: t('Pages.venues.back'),
            directions: t('Pages.venues.action'),
            title,
            intro: t('Pages.venues.intro'),
            towns: towns.map((town) => ({
              local: t('Pages.venues.local', {
                city: town.name,
                count: town.venues.length
              }),
              zoom: t('Pages.venues.zoom', { city: town.name }),
              count: t('Pages.venues.count', { count: town.venues.length })
            }))
          }}
        />
      </main>
    </>
  );
};

export default VenuesPage;
