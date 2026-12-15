import { getTranslations } from 'next-intl/server';

import type LandingProps from '@/app/_landing/types/LandingProps';

import LandingContent from './LandingContent';
import Scene from './Scene';

const LandingPage = async ({ locale }: LandingProps) => {
  const t = await getTranslations({ locale, namespace: 'Scene' });

  return (
    <>
      <Scene spin={t('spin')} />
      <LandingContent locale={locale} bottle={t('bottle')} />
    </>
  );
};

export default LandingPage;
