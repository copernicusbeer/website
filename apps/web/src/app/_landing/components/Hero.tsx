import { getTranslations } from 'next-intl/server';

import OWNER_COUNT from '@/app/_content/data/owners';
import type LandingProps from '@/app/_landing/types/LandingProps';
import Typography from '@/app/_ui/components/Typography/Typography';

import StoryScene from './StoryScene';

const Hero = async ({ locale }: LandingProps) => {
  const t = await getTranslations({ locale, namespace: 'Hero' });

  return (
    <StoryScene id="home">
      <div className="art absolute inset-0 m-auto size-full">
        <Typography
          as="h1"
          variant="display"
          className="absolute inset-x-0 top-0 bottom-[9vh] m-auto h-[1em] w-full [transform:scaleX(0.99)] overflow-hidden text-center text-[22.4vw] leading-none whitespace-nowrap text-cap compact:bottom-[54svh] compact:[transform:scaleY(1.09)] low:bottom-[7vh] low:[transform:scaleY(0.9)] [&_span]:inline-block"
        >
          Copernicus
        </Typography>
      </div>
      <div className="intro absolute bottom-[5vh] left-(--page) text-ink compact:bottom-[4svh]">
        <p className="m-0 text-[clamp(22px,2.1vw,38px)] leading-[1.07] font-[620] tracking-[-0.052em] compact:text-[clamp(18px,4.8vw,27px)] low:mb-1.5 low:text-[16px]">
          <span>{t('brand')}</span>
          <br />
          <span>{t('owners', { count: OWNER_COUNT })}</span>
        </p>
      </div>
      <Typography
        variant="chapter"
        className="down absolute right-(--page) bottom-[5vh] compact:bottom-[4svh]"
      >
        {t('beer')}
      </Typography>
    </StoryScene>
  );
};

export default Hero;
