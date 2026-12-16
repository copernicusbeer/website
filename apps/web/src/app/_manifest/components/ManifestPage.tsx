import type { Locale } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import Image from 'next/image';

import '@/app/_ui/styles/reading.css';
import InfoLayout from '@/app/_pages/components/InfoLayout';
import ExternalButton from '@/app/_ui/components/Button/ExternalButton';
import ManifestOrbit from '@/app/_ui/components/ManifestOrbit';
import OrbitPhoto from '@/app/_ui/components/OrbitPhoto';
import TextLink from '@/app/_ui/components/TextLink';
import Typography from '@/app/_ui/components/Typography/Typography';

import ManifestSeal from './ManifestSeal';
import '@/app/_manifest/styles/manifest.css';

const ManifestPage = async ({ locale }: { locale: Locale }) => {
  const t = await getTranslations({ locale });

  return (
    <InfoLayout locale={locale} slug="manifest">
      <article className="manifest">
        <div className="grid grid-cols-[61%_1fr] items-center gap-[4vw] pb-[5vw] compact:grid-cols-[1fr_auto] compact:gap-3 compact:pb-10">
          <div className="compact:contents">
            <Typography
              as="p"
              variant="eyebrow"
              className="enter-copy compact:m-0"
            >
              {t('Manifest.title')}
            </Typography>
            <Typography
              as="h1"
              variant="displayLg"
              className="enter-copy text-[min(7.25vw,138px)] leading-[1.07] text-cap compact:col-span-2 compact:row-start-2 compact:text-[14vw]"
            >
              {t('Manifest.question')}
            </Typography>
          </div>
          <ManifestSeal />
        </div>
        <div className="grid grid-cols-[40%_1fr] gap-section border-0 border-y border-solid border-ink/30 py-[4vw] compact:grid-cols-1 compact:gap-5 compact:py-9">
          <Typography
            as="p"
            variant="headingLg"
            className="leading-[1.14] text-pretty"
          >
            {t('Manifest.lead')}
          </Typography>
          <Typography
            as="div"
            variant="bodyLg"
            className="max-w-[52ch] [&>p]:mt-0 [&>p:last-child]:mb-0"
          >
            <p>{t('Manifest.aim')}</p>
            <p>{t('Manifest.experiment')}</p>
            <p>{t('Manifest.aside')}</p>
          </Typography>
        </div>
        <section className="my-section grid grid-cols-[40%_1fr] gap-section compact:my-12 compact:grid-cols-1">
          <ManifestOrbit className="manifest-globe w-full self-center fill-current compact:mx-auto compact:max-w-64" />
          <Typography
            as="div"
            variant="bodyLg"
            className="max-w-[52ch] compact:justify-self-center"
          >
            <Typography as="h2" variant="displaySm" className="text-balance">
              {t('Manifest.why')}
            </Typography>
            <p>{t('Manifest.wealth')}</p>
            <p>{t('Manifest.privacy')}</p>
            <p className="mb-0">{t('Manifest.ownership')}</p>
          </Typography>
        </section>
        <section className="mb-section grid grid-cols-[40%_1fr] gap-section compact:mb-12 compact:grid-cols-1 compact:gap-6">
          <Typography as="h2" variant="displaySm" className="text-balance">
            {t('Manifest.now')}
          </Typography>
          <Typography
            as="div"
            variant="bodyLg"
            className="max-w-[52ch] compact:justify-self-center"
          >
            <p className="mt-0">{t('Manifest.tech')}</p>
            <p>{t('Manifest.disagree')}</p>
            <p className="mb-0">{t('Manifest.learn')}</p>
          </Typography>
        </section>
        <section className="-mx-gutter grid grid-cols-2 items-center bg-ink text-stock compact:grid-cols-1">
          <div className="relative h-full min-h-[44vw] overflow-clip compact:h-[64vw]">
            <Image
              src="/images/at-the-bar.webp"
              fill
              alt={t('Photos.venues')}
              unoptimized
              className="photo-pan object-cover object-[center_39%] grayscale"
            />
          </div>
          <Typography
            as="div"
            variant="bodyLg"
            className="px-gutter py-section compact:py-10"
          >
            <Typography
              as="h2"
              variant="displaySm"
              className="text-balance text-stock"
            >
              {t('Manifest.beer')}
            </Typography>
            <Typography as="p" variant="lead">
              {t('Manifest.reason')}
            </Typography>
            <p>{t('Manifest.friends')}</p>
            <p className="mb-0">{t('Manifest.network')}</p>
          </Typography>
        </section>
        <section className="grid grid-cols-[40%_1fr] gap-x-section gap-y-6 border-0 border-b border-solid border-ink/30 py-section compact:grid-cols-1 compact:gap-6 compact:py-12">
          <Typography as="h2" variant="displaySm" className="text-balance">
            {t('Manifest.practice')}
          </Typography>
          <Typography
            as="div"
            variant="bodyLg"
            className="col-start-2 row-span-2 row-start-1 max-w-[52ch] compact:col-auto compact:row-auto compact:justify-self-center"
          >
            <p className="mt-0">{t('Manifest.share')}</p>
            <p>{t('Manifest.decide')}</p>
            <p className="mb-0">{t('Manifest.local')}</p>
          </Typography>
          <Typography
            as="p"
            variant="detail"
            className="m-0 max-w-[38ch] border-0 border-t border-solid border-ink/30 pt-4 text-base leading-relaxed compact:max-w-[52ch]"
          >
            {t('Manifest.end')}
          </Typography>
        </section>
        <section className="mt-section grid grid-cols-[1fr_40%] items-center gap-section compact:mt-14 compact:grid-cols-1">
          <div className="max-w-[47ch] text-copy compact:justify-self-center">
            <Typography as="h2" variant="displaySm" className="text-balance">
              {t('Manifest.codes')}
            </Typography>
            <Typography as="p" variant="bodyLg">
              {t('Manifest.label')}
            </Typography>
            <Typography as="p" variant="bodyLg">
              {t('Manifest.conversation')}
            </Typography>
            <Typography
              as="p"
              variant="headingMd"
              className="mx-0 mb-6 text-balance"
            >
              {t('OwnerQuestions.1.prompt')}
            </Typography>
            <TextLink href={`/${locale}/qr01/`}>
              QR 01 · {t('OwnerQuestions.1.title')}
            </TextLink>
          </div>
          <div className="w-[86%] justify-self-center compact:order-first compact:max-w-60">
            <OrbitPhoto src="/images/bottle-labels.webp" alt={t('Photos.qr')} />
          </div>
        </section>
        <div className="pt-section text-center compact:mt-12 compact:border-0 compact:border-t compact:border-solid compact:border-ink/30 compact:pt-12">
          <Typography as="p" variant="displayMd" className="text-cap">
            {t('Manifest.toast')}
          </Typography>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-base">
            <ExternalButton href={`/${locale}/qr/`}>
              {t('Navigation.contributions')}
            </ExternalButton>
            <TextLink href={`/${locale}/about/`}>
              {t('Navigation.about')}
            </TextLink>
          </div>
        </div>
      </article>
    </InfoLayout>
  );
};

export default ManifestPage;
