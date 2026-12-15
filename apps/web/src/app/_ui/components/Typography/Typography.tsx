import type { ComponentPropsWithoutRef } from 'react';

import twMerge from '@/app/_ui/utils/twMerge';

const display = 'font-display font-normal tracking-[-0.035em] uppercase';

const body = 'leading-[1.45] font-normal tracking-[-0.012em] text-pretty';

const variants = {
  display,
  displayPage: twMerge(
    display,
    'my-5 text-page leading-[1.04] text-cap compact:text-[15vw]'
  ),
  displayLg: twMerge(
    display,
    'm-0 text-[min(7.7vw,145px)] leading-[1.09] tracking-[-.018em] compact:text-[18vw]'
  ),
  displayMd: twMerge(
    display,
    'm-0 text-[min(7vw,140px)] leading-[1.1] tracking-normal text-balance compact:text-[10.8vw]'
  ),
  displaySm: twMerge(
    display,
    'm-0 text-[min(5.6vw,104px)] leading-[1.18] tracking-[-.018em] text-cap compact:text-[12vw]'
  ),
  headingXl:
    'text-[clamp(34px,4.7vw,100px)] leading-[1.08] font-bold tracking-tighter text-balance',
  headingLg:
    'm-0 text-[clamp(30px,3.3vw,76px)] leading-[1.1] font-bold tracking-tighter',
  headingStrong:
    'm-0 text-[clamp(28px,4vw,60px)] leading-tight font-[850] tracking-[-.055em]',
  headingMd: 'm-0 text-heading leading-tight font-bold tracking-tighter',
  headingSm: 'm-0 text-subhead leading-tight tracking-tighter',
  headingXs: 'm-0 text-xl font-bold tracking-tight',
  lead: twMerge('text-lead', body, 'font-medium'),
  bodyLg: twMerge('text-copy', body, 'leading-[1.55]'),
  bodyMd: twMerge('text-copy', body),
  bodySm: twMerge('text-story', body),
  detail: 'text-sm leading-snug font-medium',
  caption: 'font-mono text-caption font-medium tracking-[0.04em] uppercase',
  eyebrow: 'font-mono text-sm tracking-widest uppercase',
  chapter:
    'font-mono text-[13px] font-medium tracking-[0.04em] uppercase compact:text-xs low:text-[10px]'
};

interface Props extends ComponentPropsWithoutRef<'span'> {
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div' | 'span' | 'small' | 'strong';
  variant: keyof typeof variants;
}

const Typography = ({
  as: Tag = 'span',
  variant,
  className,
  ...props
}: Props) => (
  <Tag {...props} className={twMerge(variants[variant], className)} />
);

export default Typography;
