import { IconBrandTelegram, IconBrandX } from '@tabler/icons-react';
import type { Locale } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import Image from 'next/image';

import SITE_LINKS from '@/app/_content/data/siteLinks';
import Anchor from '@/app/_ui/components/Anchor';

import Brand from './Brand';
import FooterNav from './FooterNav';
import LanguageSelect from './LanguageSelect';
import TextLink from './TextLink';

const SiteFooter = async ({ locale }: { locale: Locale }) => {
  const t = await getTranslations({ locale });
  const home = `/${locale}/`;

  return (
    <footer className="relative z-4 bg-ink px-gutter pt-16 pb-8 text-stock compact:pt-10">
      <div className="grid grid-cols-[1.7fr_1fr_1.15fr_1fr] gap-8 pb-12 max-[1000px]:grid-cols-2 compact:grid-cols-2 compact:gap-x-4 compact:pb-8 compact:[&>nav:last-child]:col-span-2 compact:[&>nav:last-child]:grid compact:[&>nav:last-child]:grid-cols-2 compact:[&>nav:last-child]:justify-items-start compact:[&>nav:last-child>strong]:col-span-2">
        <Anchor
          href={home}
          aria-label={t('Navigation.home')}
          className="flex items-center gap-3 self-start justify-self-start text-[clamp(24px,2.4vw,48px)] leading-[.88] font-[850] tracking-[-.06em] hover:no-underline compact:col-span-2 [@media(max-height:620px)_and_(max-width:760px)]:hidden"
        >
          <Brand size={80} className="size-[2.15em] rounded-full" />
        </Anchor>
        <FooterNav label={t('Footer.explore')}>
          <TextLink direction="none" href={home + 'beers/'}>
            {t('Beers.title')}
          </TextLink>
          <TextLink direction="none" href={home + 'venues/'}>
            {t('Pages.venues.title')}
          </TextLink>
          <TextLink direction="none" href={home + 'order/'}>
            {t('Pages.order.title')}
          </TextLink>
        </FooterNav>
        <FooterNav label={t('Footer.community')}>
          <TextLink direction="none" href={home + 'about/'}>
            {t('Navigation.about')}
          </TextLink>
          <TextLink direction="none" href={home + 'manifest/'}>
            {t('Manifest.title')}
          </TextLink>
          <TextLink direction="none" href={home + 'qr/'}>
            {t('Footer.qr')}
          </TextLink>
          <TextLink direction="none" href={home + 'qr/#how-it-works'}>
            {t('Footer.how')}
          </TextLink>
        </FooterNav>
        <FooterNav label={t('Footer.info')}>
          <TextLink direction="none" href={home + 'contact/'}>
            {t('Pages.contact.title')}
          </TextLink>
          {(['refunds', 'terms', 'cookies'] as const).map((page) => (
            <TextLink key={page} direction="none" href={home + page + '/'}>
              {t(`Pages.${page}.title`)}
            </TextLink>
          ))}
        </FooterNav>
      </div>
      <div className="flex flex-wrap items-center gap-6 pt-7 text-sm [border-top:1px_solid_#fff7e844] compact:flex-wrap compact:gap-4">
        <Anchor href="https://www.nix18.nl/" className="flex">
          <Image
            src="/images/nix18.png"
            width={111}
            height={30}
            alt="NIX18"
            loading="eager"
            unoptimized
          />
        </Anchor>
        <span className="compact:w-full">{t('Footer.adults')}</span>
        <div className="ml-auto flex flex-wrap items-center gap-x-4 gap-y-3 compact:ml-0">
          <TextLink direction="up" className="text-sm" href="#main">
            {t('Footer.top')}
          </TextLink>
          <div className="flex items-center gap-1">
            <TextLink
              direction="none"
              className="mr-3"
              href={home + 'privacy/'}
            >
              {t('Pages.privacy.title')}
            </TextLink>
            <LanguageSelect locale={locale} label={t('Footer.language')} />
            {(
              [
                [IconBrandX, SITE_LINKS.twitter, 'X'],
                [IconBrandTelegram, SITE_LINKS.telegram, 'Telegram']
              ] as const
            ).map(([Icon, href, name]) => (
              <Anchor
                key={name}
                href={href}
                aria-label={name}
                className="grid size-11 place-items-center rounded-full hover:bg-stock/15 focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <Icon size={21} stroke={1.85} aria-hidden="true" />
              </Anchor>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
