import type { ComponentPropsWithoutRef } from 'react';

import Anchor from '@/app/_ui/components/Anchor';
import twMerge from '@/app/_ui/utils/twMerge';

const tones = {
  ghost: 'bg-transparent text-ink ring-1 ring-inset ring-ink hover:bg-ink/10',
  muted: 'bg-ink/10 text-ink hover:bg-ink hover:text-stock',
  ink: 'bg-ink text-stock',
  stock: 'bg-stock text-ink',
  scene: 'bg-(--tone) text-(--reverse)'
};

type Props = { size?: 'inherit' | 'responsive'; tone?: keyof typeof tones } & (
  | (ComponentPropsWithoutRef<'a'> & { href: string })
  | ComponentPropsWithoutRef<'button'>
);

const Button = ({
  tone = 'ink',
  size = 'inherit',
  className,
  ...props
}: Props) => {
  const styles = twMerge(
    'pill inline-flex h-[3.12em] cursor-pointer items-center justify-center gap-[0.85em] rounded-full border-0 px-[1.4em] py-0 font-sans leading-none font-[650] tracking-normal whitespace-nowrap no-underline hover:no-underline disabled:opacity-60 motion-safe:transition-transform motion-safe:hover:scale-[1.035] motion-safe:active:scale-95 compact:gap-[0.65em] compact:px-[1.15em] low:h-9',
    tones[tone],
    size === 'responsive' && 'text-base compact:text-sm',
    className
  );

  if ('href' in props) return <Anchor className={styles} {...props} />;

  return <button type="button" className={styles} {...props} />;
};

export default Button;
