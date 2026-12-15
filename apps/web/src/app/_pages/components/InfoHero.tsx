import type { Locale } from 'next-intl';
import { getTranslations } from 'next-intl/server';

import pages from '@/app/_pages/data/pages';
import ExternalButton from '@/app/_ui/components/Button/ExternalButton';
import OrbitPhoto from '@/app/_ui/components/OrbitPhoto';
import OrbitPrint from '@/app/_ui/components/OrbitPrint';
import Typography from '@/app/_ui/components/Typography/Typography';
import twMerge from '@/app/_ui/utils/twMerge';

interface Props {
  locale: Locale;
  page: Exclude<keyof typeof pages, 'venues' | 'contact'>;
}

const InfoHero = async ({ locale, page }: Props) => {
  const t = await getTranslations({ locale });
  const title = t(`Pages.${page}.title`);
  const intro = t(`Pages.${page}.intro`);
  const label = t(`Pages.${page}.label`);
  const photo = page === 'order' ? pages.order.photo : undefined;

  return (
    <div className="grid grid-cols-[55%_1fr] items-center gap-[5vw] compact:grid-cols-1">
      <div className="enter-copy">
        <Typography as="div" variant="eyebrow">
          {label}
        </Typography>
        <Typography as="h1" variant="displayPage">
          {title}
        </Typography>

        <Typography as="p" variant="lead" className="mt-0 mb-7 max-w-[36ch]">
          {intro}
        </Typography>
        {page !== 'order' && (
          <ExternalButton href={`/${locale}/contact/`} size="responsive">
            {t('Pages.contact.title')}
          </ExternalButton>
        )}
      </div>
      <div
        className={twMerge(
          'info-art enter-art mx-auto w-full max-w-135 compact:mt-4 compact:max-w-67.5',
          photo && 'compact:max-w-[min(28svh,270px)]'
        )}
      >
        {photo ? (
          <OrbitPhoto src={photo.src} alt={t(photo.alt)} />
        ) : (
          <OrbitPrint moon={page === 'privacy'} />
        )}
      </div>
    </div>
  );
};

export default InfoHero;
