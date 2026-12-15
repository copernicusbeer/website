import type { ComponentPropsWithoutRef } from 'react';

import twMerge from '@/app/_ui/utils/twMerge';

interface Props extends ComponentPropsWithoutRef<'section'> {
  layout?: 'stack' | 'split';
  spacing?: 'none' | 'section' | 'editorial';
}

const spacingStyles = {
  none: '',
  section: 'py-section compact:py-20',
  editorial: 'py-editorial'
};

const Section = ({
  layout = 'stack',
  spacing = 'none',
  className,
  ...props
}: Props) => (
  <section
    {...props}
    className={twMerge(
      'px-gutter',
      layout === 'split' &&
        'grid grid-cols-2 items-center gap-[6vw] compact:grid-cols-1',
      spacingStyles[spacing],
      className
    )}
  />
);

export default Section;
