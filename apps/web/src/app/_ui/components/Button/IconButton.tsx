import type { ComponentProps } from 'react';

import twMerge from '@/app/_ui/utils/twMerge';

type Props = ComponentProps<'button'> & { 'aria-label': string };

const IconButton = ({ className, ...props }: Props) => (
  <button
    type="button"
    className={twMerge(
      'grid size-11 cursor-pointer place-items-center rounded-full border-0 bg-transparent p-0 text-inherit',
      className
    )}
    {...props}
  />
);

export default IconButton;
