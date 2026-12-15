import { IconArrowLeft } from '@tabler/icons-react';
import type { Locale } from 'next-intl';
import { getTranslations } from 'next-intl/server';

import Anchor from '@/app/_ui/components/Anchor';
import Brand from '@/app/_ui/components/Brand';
import Button from '@/app/_ui/components/Button/Button';
import ButtonContent from '@/app/_ui/components/Button/ButtonContent';
import Typography from '@/app/_ui/components/Typography/Typography';

import LostPlanet from './LostPlanet';

const LostPage = async ({ locale }: { locale: Locale }) => {
  const t = await getTranslations({ locale });
  const home = '/' + locale + '/';

  return (
    <main
      className="lost box-border flex min-h-dvh flex-col items-center justify-center px-[6vw] py-[5vh] text-center"
      lang={locale}
    >
      <Anchor
        href={home}
        className="inline-flex items-center gap-3 text-left text-2xl leading-[.88] font-[850] tracking-[-.06em] text-inherit no-underline"
      >
        <Brand size={52} />
      </Anchor>
      <div
        className="lost-number enter-art flex items-center justify-center text-cap"
        aria-hidden="true"
      >
        <span>4</span>
        <LostPlanet />
        <span>4</span>
      </div>
      <Typography as="h1" variant="headingStrong" className="enter-copy">
        <span className="sr-only">404 · </span>
        {t('Lost.title')}
      </Typography>
      <Typography
        as="p"
        variant="bodySm"
        className="enter-copy mt-3 mb-7 max-w-[42ch]"
      >
        {t('Lost.text')}
      </Typography>
      <Button href={home} className="text-base">
        <ButtonContent
          contentLeft={<IconArrowLeft size="1.3em" stroke={1.9} />}
        >
          {t('Form.home')}
        </ButtonContent>
      </Button>
    </main>
  );
};

export default LostPage;
