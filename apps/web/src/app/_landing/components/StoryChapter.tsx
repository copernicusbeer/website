import { getTranslations } from 'next-intl/server';

import type chapters from '@/app/_landing/data/chapters';
import storyStyles from '@/app/_landing/styles/storyStyles';
import type LandingProps from '@/app/_landing/types/LandingProps';
import Button from '@/app/_ui/components/Button/Button';
import ExternalButton from '@/app/_ui/components/Button/ExternalButton';
import ManifestOrbit from '@/app/_ui/components/ManifestOrbit';
import Typography from '@/app/_ui/components/Typography/Typography';
import twMerge from '@/app/_ui/utils/twMerge';

import StoryScene from './StoryScene';

type StoryChapterProps = LandingProps & {
  id: (typeof chapters)[number];
};

const links = {
  story: { path: 'about', label: 'Navigation.about' },
  label: { path: 'qr', label: 'Navigation.contributions' },
  manifest: { path: 'manifest', label: 'Navigation.manifest' }
} as const;

const StoryChapter = async (props: StoryChapterProps) => {
  const { id, locale } = props;
  const t = await getTranslations({ locale });
  const link = id === 'collective' || id === 'ipa' ? null : links[id];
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
      {id === 'manifest' && (
        <ManifestOrbit
          id="manifest-orbit"
          className="pointer-events-none absolute top-[54%] left-[28%] size-[min(49vw,78svh)] -translate-1/2 fill-current compact:static compact:mb-2 compact:max-h-[91vw] compact:min-h-0 compact:w-[109%] compact:flex-1 compact:translate-x-0 compact:translate-y-0 compact:self-center low:absolute low:mb-0 low:size-[min(38vw,68svh)] low:-translate-1/2"
        />
      )}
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
          {t(`Chapters.${id}.body`)}
        </Typography>
        {link && (
          <ExternalButton
            tone="scene"
            size="responsive"
            className="compact:mt-1.5 low:mt-0 low:text-xs"
            href={`/${locale}/${link.path}/`}
          >
            {t(link.label)}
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
