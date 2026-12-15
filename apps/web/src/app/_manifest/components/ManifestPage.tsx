import type { Locale } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import Image from 'next/image';

import InfoLayout from '@/app/_pages/components/InfoLayout';
import ExternalButton from '@/app/_ui/components/Button/ExternalButton';
import OrbitPhoto from '@/app/_ui/components/OrbitPhoto';
import TextLink from '@/app/_ui/components/TextLink';
import Typography from '@/app/_ui/components/Typography/Typography';

import ManifestSeal from './ManifestSeal';

const ManifestPage = async ({ locale }: { locale: Locale }) => {
  const t = await getTranslations({ locale });

  return (
    <InfoLayout locale={locale} slug="manifest">
      <article>
        <div className="grid grid-cols-[56%_1fr] items-center gap-[4vw] pb-section compact:grid-cols-[1fr_auto] compact:gap-3 compact:pb-10">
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
              className="enter-copy text-cap compact:col-span-2 compact:row-start-2 compact:text-[14vw]"
            >
              {t('Manifest.question')}
            </Typography>
          </div>
          <ManifestSeal />
        </div>
        <Typography
          as="div"
          variant="bodyLg"
          className="enter-copy mx-auto max-w-[57ch]"
        >
          <Typography as="p" variant="lead">
            {t('Manifest.lead')}
          </Typography>
          <p>{t('Manifest.aim')}</p>
          <p>{t('Manifest.aside')}</p>
        </Typography>
        <section className="my-section grid grid-cols-[40%_1fr] items-center gap-section compact:my-14 compact:grid-cols-1">
          <Image
            src="/images/at-the-bar.webp"
            width={1066}
            height={1600}
            alt={t('Photos.venues')}
            unoptimized
            className="block aspect-4/5 h-auto w-full object-cover grayscale compact:aspect-3/2 compact:object-[center_39%]"
          />
          <Typography
            as="div"
            variant="bodyLg"
            className="max-w-[42ch] compact:max-w-[57ch] compact:justify-self-center"
          >
            <Typography as="h2" variant="displaySm">
              {t('Manifest.beer')}
            </Typography>
            <p>{t('Manifest.friends')}</p>
            <p>{t('Manifest.network')}</p>
          </Typography>
        </section>
        <Typography as="div" variant="bodyLg" className="mx-auto max-w-[57ch]">
          <Typography as="h2" variant="headingLg" className="text-balance">
            {t('Manifest.why')}
          </Typography>
          <p>{t('Manifest.wealth')}</p>
          <p>{t('Manifest.privacy')}</p>
          <p>{t('Manifest.tech')}</p>
          <Typography as="h2" variant="headingLg" className="mt-14">
            {t('Manifest.practice')}
          </Typography>
          <p>{t('Manifest.share')}</p>
          <p>{t('Manifest.decide')}</p>
          <p>{t('Manifest.end')}</p>
        </Typography>
        <section className="mt-section grid grid-cols-[1fr_34%] items-center gap-section compact:mt-14 compact:grid-cols-1">
          <div className="max-w-[42ch] justify-self-end text-copy compact:justify-self-center">
            <Typography as="p" variant="bodyLg">
              {t('Manifest.label')}
            </Typography>
            <Typography
              as="h2"
              variant="headingMd"
              className="mb-6 text-balance"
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
        <div className="pt-section text-center compact:pt-12">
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
