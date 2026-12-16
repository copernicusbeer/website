import type { Locale } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import Image from 'next/image';

import '@/app/_ui/styles/reading.css';
import OWNER_COUNT from '@/app/_content/data/owners';
import ExternalButton from '@/app/_ui/components/Button/ExternalButton';
import OrbitPhoto from '@/app/_ui/components/OrbitPhoto';
import Section from '@/app/_ui/components/Section/Section';
import SiteHeader from '@/app/_ui/components/SiteHeader';
import TextLink from '@/app/_ui/components/TextLink';
import Typography from '@/app/_ui/components/Typography/Typography';

import BrewingProcess from './BrewingProcess';
import BrewMilestone from './BrewMilestone';
import OwnerOrbit from './OwnerOrbit';
import '@/app/_about/styles/about.css';

const AboutPage = async ({ locale }: { locale: Locale }) => {
  const t = await getTranslations({ locale });
  const batch = 12;
  const litres = 12156;

  return (
    <>
      <SiteHeader page="about" locale={locale} />
      <main id="main" className="about overflow-clip">
        <Section
          layout="split"
          className="min-h-[90svh] pt-28 pb-12 compact:min-h-dvh compact:content-center compact:gap-1 compact:pt-24 compact:pb-10"
        >
          <div
            aria-hidden="true"
            className="owner-system enter-art relative flex aspect-square items-center justify-center compact:mx-auto compact:w-[min(78vw,40svh)]"
          >
            <OwnerOrbit />
            <span className="relative font-display text-[33vw] leading-none tracking-[-.06em] text-cap compact:text-[min(64vw,33svh)]">
              {OWNER_COUNT}
            </span>
            <OwnerOrbit front />
          </div>
          <div className="enter-copy">
            <Typography as="p" variant="eyebrow" className="mt-0 mb-5">
              {t('Navigation.about')}
            </Typography>
            <Typography as="h1" variant="displayLg">
              {t('About.question')}
              <br />
              {t('About.subject')}
            </Typography>
            <Typography as="p" variant="bodyLg" className="max-w-[42ch]">
              {t('About.lead')}
            </Typography>
            <TextLink href={`/${locale}/manifest/`} className="py-2">
              {t('Navigation.manifest')}
            </TextLink>
          </div>
        </Section>
        <Section
          id="origin"
          className="grid grid-cols-[40%_1fr] items-center gap-section bg-ink pt-[clamp(118px,9vw,220px)] text-stock compact:grid-cols-1 compact:pt-0"
        >
          <Image
            src="/images/around-the-table.webp"
            width={1600}
            height={1200}
            unoptimized
            alt={t('Photos.group')}
            className="order-last block h-auto w-full self-center grayscale compact:order-first"
          />
          <div className="self-center">
            <Typography as="h2" variant="headingLg" className="max-w-[22ch]">
              {t('About.origin')}
            </Typography>
            <Typography as="div" variant="bodyLg" className="mt-7 max-w-[42ch]">
              <p>{t('About.holders', { count: OWNER_COUNT })}</p>
              <p className="mb-0">{t('About.why')}</p>
            </Typography>
          </div>
        </Section>
        <Section className="bg-ink py-editorial text-center text-stock">
          <Typography
            as="h2"
            variant="displayMd"
            className="mb-14 compact:mb-10"
          >
            {t('About.principle')}
          </Typography>
          <BrewingProcess
            proposal={{
              heading: t('About.proposal'),
              body: t('About.propose')
            }}
            decision={{ heading: t('About.decision'), body: t('About.decide') }}
            brewing={{ heading: t('About.brewing'), body: t('About.solo') }}
          />
        </Section>
        <BrewMilestone
          locale={locale}
          caption={t('About.progress', { batch })}
          litres={litres}
          total={t('About.total')}
          description={t('About.milestone', { batch, litres })}
        />
        <Section layout="split" spacing="editorial">
          <div className="relative aspect-square overflow-hidden compact:aspect-4/3">
            <Image
              src="/images/tank-tasting.webp"
              fill
              unoptimized
              alt={t('Photos.tasting')}
              className="photo-pan object-cover object-[20%_center] grayscale"
            />
          </div>
          <div className="self-center">
            <Typography as="h2" variant="displaySm">
              {t('About.brew')}
              <br />
              {t('About.recipe')}
            </Typography>
            <Typography as="div" variant="bodyLg" className="max-w-[42ch]">
              <p>{t('About.batch')}</p>
              <p>{t('About.can')}</p>
              <p>{t('About.today')}</p>
              <TextLink href={`/${locale}/beers/`} className="py-2 text-base">
                {t('Beers.title')}
              </TextLink>
            </Typography>
          </div>
        </Section>
        <Section layout="split" className="pb-editorial">
          <div>
            <Typography as="h2" variant="displaySm" className="text-ink">
              {t('About.network')}
            </Typography>
            <Typography as="div" variant="bodyLg" className="max-w-[42ch]">
              <p>{t('About.codes')}</p>
              <p>{t('About.example')}</p>
            </Typography>
            <ExternalButton
              href={`/${locale}/qr/`}
              size="responsive"
              className="mt-3"
            >
              {t('Navigation.contributions')}
            </ExternalButton>
          </div>
          <div className="mx-auto w-[86%] compact:order-first compact:mb-5">
            <OrbitPhoto src="/images/bottle-labels.webp" alt={t('Photos.qr')} />
          </div>
        </Section>
      </main>
    </>
  );
};

export default AboutPage;
