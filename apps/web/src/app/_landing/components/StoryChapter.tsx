import { getTranslations } from 'next-intl/server';

import storyStyles from '@/app/_landing/styles/storyStyles';
import type LandingProps from '@/app/_landing/types/LandingProps';
import Button from '@/app/_ui/components/Button/Button';
import ExternalButton from '@/app/_ui/components/Button/ExternalButton';
import Typography from '@/app/_ui/components/Typography/Typography';
import twMerge from '@/app/_ui/utils/twMerge';

import ManifestOrbit from './ManifestOrbit';
import StoryScene from './StoryScene';

type StoryChapterProps = LandingProps & {
  id: 'story' | 'collective' | 'ipa' | 'label' | 'manifest';
};

const StoryChapter = async (props: StoryChapterProps) => {
  const { id, locale } = props;
  const t = await getTranslations({ locale });
  const product = id === 'label' || id === 'ipa';
  const heading = twMerge(
    product ? 'text-[min(6vw,9vh)] text-cap' : 'text-[min(5.65vw,8.6vh)]',
    'mx-0 my-[0.29em] leading-none compact:my-3 compact:text-[clamp(32px,9.6vw,62px)] compact:leading-[1.1] compact:tracking-[-0.015em] compact:text-balance compact:low:text-[7.3vh]'
  );

  const paragraph =
    'my-[0.8em] max-w-[38ch] font-medium compact:max-w-[44ch] compact:text-[clamp(16px,4.25vw,19px)] compact:font-normal low:text-[13px] low:leading-tight';

  return (
    <StoryScene
      id={id}
      className={twMerge(
        storyStyles.CHAPTER_SCENE,
        id === 'collective' && 'justify-end',
        id === 'manifest' &&
          'justify-end compact:flex-col compact:justify-center compact:pt-24 low:flex-row low:justify-end low:pt-14'
      )}
    >
      {id === 'manifest' && <ManifestOrbit />}
      <article className={storyStyles.CHAPTER_ARTICLE}>
        <Typography as="small" variant="chapter">
          {t(`Chapters.${id}.eyebrow`)}
        </Typography>
        <Typography as="h2" variant="display" className={heading}>
          {t(`Chapters.${id}.heading`)}{' '}
          <br
            className={
              id === 'collective' ? 'low:hidden' : 'compact:hidden low:hidden'
            }
          />
          {t(`Chapters.${id}.continuation`)}
        </Typography>
        {id === 'ipa' && (
          <small className="font-mono text-[clamp(14px,1.15vw,19px)] font-medium tracking-[0.04em] uppercase max-[900px]:text-xs max-[900px]:tracking-normal low:text-[11px]">
            {t('Chapters.ipa.specification')}
          </small>
        )}
        <Typography as="p" variant="bodySm" className={paragraph}>
          {t(`Chapters.${id}.intro`)}
        </Typography>
        <Typography as="p" variant="bodySm" className={paragraph}>
          {t(`Chapters.${id}.body`)}
        </Typography>
        {(id === 'label' || id === 'manifest') && (
          <ExternalButton
            tone="scene"
            size="responsive"
            className="compact:mt-1.5 low:mt-0 low:text-xs"
            href={`/${locale}/${id === 'label' ? 'qr' : 'manifest'}/`}
          >
            {t(
              id === 'label'
                ? 'Navigation.contributions'
                : 'Navigation.manifest'
            )}
          </ExternalButton>
        )}
        {id === 'ipa' && (
          <div className="flex flex-wrap gap-3 text-base max-[980px]:gap-2 max-[980px]:text-sm low:text-xs">
            <ExternalButton href={`/${locale}/order/`}>
              {t('Pages.order.title')}
            </ExternalButton>
            <Button tone="ghost" href={`/${locale}/beers/`}>
              {t('Chapters.ipa.action')}
            </Button>
          </div>
        )}
      </article>
    </StoryScene>
  );
};

export default StoryChapter;
