import {
  IconArrowDown,
  IconArrowLeft,
  IconArrowRight,
  IconArrowUp,
  IconArrowUpRight,
  IconMail
} from '@tabler/icons-react';
import type { ComponentPropsWithoutRef } from 'react';

import Anchor from '@/app/_ui/components/Anchor';
import ButtonContent from '@/app/_ui/components/Button/ButtonContent';
import twMerge from '@/app/_ui/utils/twMerge';

const icons = {
  right: IconArrowRight,
  left: IconArrowLeft,
  down: IconArrowDown,
  up: IconArrowUp,
  external: IconArrowUpRight,
  mail: IconMail
};

interface Props extends ComponentPropsWithoutRef<'a'> {
  href: string;
  direction?: keyof typeof icons | 'none';
}

const TextLink = ({
  direction = 'right',
  className,
  children,
  ...props
}: Props) => {
  const Icon = direction === 'none' ? null : icons[direction];
  const icon = Icon && <Icon size="1.25em" stroke={1.9} />;
  const before = direction === 'left' || direction === 'down';

  return (
    <Anchor
      {...props}
      className={twMerge(
        'inline-link inline-flex items-center gap-[.48em] rounded-full font-sans leading-tight font-[650] tracking-[-.02em] no-underline hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-4',
        className
      )}
    >
      <ButtonContent
        contentLeft={before ? icon : null}
        contentRight={before ? null : icon}
      >
        {children}
      </ButtonContent>
    </Anchor>
  );
};

export default TextLink;
