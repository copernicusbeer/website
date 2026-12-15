import { getTranslations } from 'next-intl/server';

import storyStyles from '@/app/_landing/styles/storyStyles';
import type LandingProps from '@/app/_landing/types/LandingProps';
import Button from '@/app/_ui/components/Button/Button';
import ExternalButton from '@/app/_ui/components/Button/ExternalButton';
import Typography from '@/app/_ui/components/Typography/Typography';
import twMerge from '@/app/_ui/utils/twMerge';

import StoryScene from './StoryScene';

const Finale = async ({ locale }: LandingProps) => {
  const t = await getTranslations({ locale });

  return (
    <StoryScene
      id="drink"
      className={twMerge('justify-end', storyStyles.CHAPTER_SCENE)}
    >
      <Typography
        as="h2"
        variant="display"
        className="absolute top-[42%] left-[4.5%] m-0 flex w-[91%] transform-[translateY(-50%)] justify-between text-[min(24.2vw,42vh)] leading-none text-ink compact:top-[43%] compact:text-[21.1vw] low:top-[43%] low:text-[39vh]"
        aria-label="Huzzah!"
      >
        <span>Huz</span>
        <span>zah!</span>
      </Typography>
      <article className="absolute bottom-[14%] left-(--page) z-3 flex w-[92%] items-end justify-between compact:relative compact:bottom-auto compact:left-0 compact:w-full compact:flex-col compact:items-center compact:gap-3 low:absolute low:bottom-[13%] low:left-[5%] low:w-[90%] low:flex-row">
        <p className="m-0 max-w-[23ch] text-[clamp(18px,1.8vw,32px)] leading-[1.13] font-[650] tracking-[-0.04em] compact:max-w-[22ch] compact:text-[clamp(15px,3.8vw,23px)] low:text-[14px]">
          {t('Drink.invitation')}
        </p>
        <div className="flex items-center gap-3 text-[clamp(16px,1.4vw,25px)] max-[1000px]:gap-2 max-[1000px]:text-[14px] low:text-[12px] max-[1000px]:[&_a]:px-3 low:[&_a]:px-2">
          <ExternalButton href={`/${locale}/venues/`} tone="scene">
            {t('Pages.venues.title')}
          </ExternalButton>
          <Button href={`/${locale}/order/`} tone="ghost">
            {t('Pages.order.title')}
          </Button>
        </div>
      </article>
    </StoryScene>
  );
};

export default Finale;
