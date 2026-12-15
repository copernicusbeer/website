import { Radio as BaseRadio } from '@base-ui/react/radio';

import twMerge from '@/app/_ui/utils/twMerge';

type Props = Omit<BaseRadio.Root.Props, 'className'> & { className?: string };

const RadioItem = ({ children, className, ...props }: Props) => (
  <BaseRadio.Root
    {...props}
    className={twMerge(
      'flex cursor-pointer items-center gap-2 rounded-full bg-ink/10 px-4 py-3 data-checked:bg-ink data-checked:text-stock compact:text-sm',
      className
    )}
  >
    <span className="grid size-4 place-items-center rounded-full bg-stock ring-1 ring-ink/40">
      <BaseRadio.Indicator className="size-2.5 rounded-full bg-cap" />
    </span>
    {children}
  </BaseRadio.Root>
);

export default RadioItem;
