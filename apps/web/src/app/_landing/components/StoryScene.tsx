import type { ReactNode } from 'react';

import storyStyles from '@/app/_landing/styles/storyStyles';
import twMerge from '@/app/_ui/utils/twMerge';

interface Props {
  id: string;
  className?: string;
  children: ReactNode;
}

const StoryScene = ({ id, className, children }: Props) => (
  <section id={id} className={storyStyles.HEIGHT}>
    <div
      className={twMerge(
        'story-frame relative flex items-center px-[8%] low:px-[5%] low:pt-13.5 low:pb-2.5',
        storyStyles.HEIGHT,
        className
      )}
    >
      {children}
    </div>
  </section>
);

export default StoryScene;
