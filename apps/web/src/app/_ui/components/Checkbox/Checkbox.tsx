import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox';
import { IconCheck } from '@tabler/icons-react';

import twMerge from '@/app/_ui/utils/twMerge';

type Props = Omit<BaseCheckbox.Root.Props, 'className'> & {
  className?: string;
};

const Checkbox = ({ children, className, ...props }: Props) => (
  <BaseCheckbox.Root
    {...props}
    className={twMerge(
      'grid size-5 shrink-0 place-items-center rounded-md border border-solid border-ink/60 bg-stock text-stock focus-visible:outline-2 focus-visible:outline-offset-2 data-checked:bg-ink',
      className
    )}
  >
    {children ?? (
      <BaseCheckbox.Indicator className="flex">
        <IconCheck size={16} stroke={3} aria-hidden="true" />
      </BaseCheckbox.Indicator>
    )}
  </BaseCheckbox.Root>
);

export default Checkbox;
