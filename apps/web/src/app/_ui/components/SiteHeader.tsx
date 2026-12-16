import type { Locale } from 'next-intl';
import { getTranslations } from 'next-intl/server';

import Anchor from '@/app/_ui/components/Anchor';
import ExternalButton from '@/app/_ui/components/Button/ExternalButton';
import twMerge from '@/app/_ui/utils/twMerge';

import Brand from './Brand';
import Navigation from './Navigation';

interface Props {
  locale: Locale;
  page?: string;
}

const SiteHeader = async ({ locale, page }: Props) => {
  const t = await getTranslations({ locale });

  const home = page ? `/${locale}/` : '';

  return (
    <header
      className={twMerge(
        page === 'manifest' ? 'absolute' : 'fixed',
        'inset-x-(--page) top-[3.5vh] z-5 flex items-center justify-between text-[16px] font-[650] compact:top-4.5 compact:gap-2 low:top-2 low:text-[13px]'
      )}
    >
      <Anchor
        className="brand -ml-1 flex items-center gap-[0.45em] py-0.75 pr-3.75 pl-1 text-[clamp(20px,1.7vw,32px)] leading-[0.86] font-[850] tracking-[-0.06em] hover:no-underline compact:mr-auto compact:pr-2.25 compact:text-[clamp(14px,4.35vw,19px)] low:text-[16px]"
        href={home + '#home'}
        aria-label={t('Navigation.home')}
      >
        <Brand playful size={52} className="size-[2.15em]" />
      </Anchor>
      <Navigation menu={t('Navigation.menu')} label={t('Navigation.main')}>
        <Anchor
          href={`/${locale}/beers/`}
          aria-current={page === 'beers' ? 'page' : undefined}
        >
          {t('Beers.title')}
        </Anchor>
        <Anchor
          aria-current={page === 'venues' ? 'page' : undefined}
          href={`/${locale}/venues/`}
        >
          {t('Pages.venues.title')}
        </Anchor>
        <Anchor
          href={`/${locale}/about/`}
          aria-current={page === 'about' ? 'page' : undefined}
        >
          {t('Navigation.about')}
        </Anchor>
      </Navigation>
      {page !== 'order' && (
        <ExternalButton
          href={`/${locale}/order/`}
          tone="scene"
          className="text-[16px] compact:text-[clamp(12px,3.35vw,14px)]"
        >
          {t('Pages.order.title')}
        </ExternalButton>
      )}
    </header>
  );
};

export default SiteHeader;
