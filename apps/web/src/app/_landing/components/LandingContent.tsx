import type LandingProps from '@/app/_landing/types/LandingProps';
import SiteHeader from '@/app/_ui/components/SiteHeader';

import Finale from './Finale';
import Hero from './Hero';
import StoryChapter from './StoryChapter';

const LandingContent = ({
  locale,
  bottle
}: LandingProps & { bottle: string }) => (
  <>
    <SiteHeader locale={locale} />
    <main id="main" className="overflow-clip">
      <div className="product-stage pointer-events-none sticky top-0 z-2 h-dvh">
        <div id="shadow" />
        <div id="can-shadow" />
        <div id="table" />
        <div id="capShadow" />
        <canvas aria-label={bottle} />
      </div>
      <Hero locale={locale} />
      <StoryChapter locale={locale} id="story" />
      <StoryChapter locale={locale} id="collective" />
      <StoryChapter locale={locale} id="ipa" />
      <StoryChapter locale={locale} id="label" />
      <StoryChapter locale={locale} id="manifest" />
      <Finale locale={locale} />
    </main>
  </>
);

export default LandingContent;
