import type { Locale } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import Image from 'next/image';

import BeerBottle from '@/app/_beers/components/BeerBottle';
import Ingredients from '@/app/_beers/components/Ingredients';
import IpaPair from '@/app/_beers/components/IpaPair';
import packs from '@/app/_order/data/packs';
import ItemListSchema from '@/app/_seo/components/ItemListSchema';
import pageUrls from '@/app/_seo/utils/pageUrls';
import ExternalButton from '@/app/_ui/components/Button/ExternalButton';
import SiteHeader from '@/app/_ui/components/SiteHeader';
import TextLink from '@/app/_ui/components/TextLink';
import Typography from '@/app/_ui/components/Typography/Typography';
import twMerge from '@/app/_ui/utils/twMerge';
import '@/app/_beers/styles/beers.css';

const BeersPage = async ({ locale }: { locale: Locale }) => {
  const t = await getTranslations({ locale });

  return (
    <>
      <ItemListSchema
        name={t('Beers.title')}
        items={packs
          .filter((pack) => pack.id !== 'ipa-can')
          .map(({ name, id }) => ({
            name,
            url: pageUrls('beers')[locale] + '#' + id
          }))}
      />
      <SiteHeader locale={locale} page="beers" />
      <main id="main" className="overflow-clip">
        <div className="beer-showcase px-gutter compact:grid compact:min-h-dvh compact:items-center">
          <h1 className="sr-only">{t('Beers.title')}</h1>
          <article
            id="ipa-beer"
            className="beer-feature grid items-center compact:flex compact:flex-col"
          >
            <div className="enter-copy self-end compact:self-stretch">
              <Typography as="div" variant="caption">
                American IPA · {t('Beers.strength')} · 33 cl · {t('Beers.ipa')}
              </Typography>
              <Typography
                as="h2"
                variant="display"
                className="mx-0 mt-[.065em] mb-[.1em] text-[min(21vw,31svh)] leading-none text-cap compact:text-[min(29vw,140px)]"
              >
                IPA
              </Typography>
            </div>
            <IpaPair image={t('Beers.image')} />
            <div className="enter-copy self-start">
              <Typography as="p" variant="bodyMd" className="m-0 max-w-[35ch]">
                {t('Beers.taste')}
              </Typography>

              <div className="mt-6 flex flex-wrap items-center gap-4 text-base font-bold tracking-normal">
                <ExternalButton href={`/${locale}/order/#ipa-beer`}>
                  {t('Pages.order.title')}
                </ExternalButton>
                <TextLink direction="external" href="https://untp.beer/aaK7a">
                  <span className="flex items-center gap-2">
                    <Image
                      src="/images/untappd.svg"
                      width={22}
                      height={22}
                      alt=""
                      unoptimized
                    />
                    {t('Beers.reviews')}
                  </span>
                </TextLink>
              </div>
              <Ingredients locale={locale} beer="ipa" />
            </div>
          </article>
        </div>
        {(['zero', 'special'] as const).map((id) => {
          const special = id === 'special';

          return (
            <article
              key={id}
              id={id}
              className={twMerge(
                special ? 'bg-ink text-stock' : 'bg-cap text-ink',
                'beer-print grid grid-cols-2 items-center gap-[5vw] overflow-hidden px-gutter py-section compact:min-h-dvh compact:grid-cols-1 compact:content-center compact:gap-6 compact:pt-24 compact:pb-12'
              )}
            >
              <BeerBottle id={id} alt={t(`Beers.${id}Image`)} />
              <div className="enter-copy">
                <Typography as="div" variant="caption">
                  {t(`Beers.${id}Strength`)} · {t('Beers.bottle')}
                </Typography>
                <Typography
                  as="h2"
                  variant="display"
                  className={twMerge(
                    'my-5',
                    special
                      ? 'text-[8.1vw] compact:text-[16vw]'
                      : 'text-[min(17vw,26svh)] tracking-normal compact:text-[24vw]',
                    'leading-none'
                  )}
                >
                  {special ? 'Devil’s Share' : '0.0'}
                </Typography>
                <Typography
                  as="p"
                  variant="bodyMd"
                  className="mt-0 mb-6 max-w-[35ch]"
                >
                  {t(`Beers.${id}`)}
                </Typography>
                <div className="flex flex-wrap items-center gap-4 text-base">
                  <ExternalButton
                    href={`/${locale}/order/#${id}`}
                    tone={special ? 'stock' : 'ink'}
                    className="text-base"
                  >
                    {t('Pages.order.title')}
                  </ExternalButton>
                  {special && (
                    <TextLink
                      direction="external"
                      href="https://devilsshare.org/copernicus-x-devilsshare-beer/"
                    >
                      The Devil’s Share
                    </TextLink>
                  )}
                </div>
                <Ingredients locale={locale} beer={id} />
              </div>
            </article>
          );
        })}
      </main>
    </>
  );
};

export default BeersPage;
