import { Select as BaseSelect } from '@base-ui/react/select';

import twMerge from '@/app/_ui/utils/twMerge';

type Props = Omit<BaseSelect.Trigger.Props, 'className'> & {
  className?: string;
};

const SelectTrigger = ({ className, ...props }: Props) => (
  <BaseSelect.Trigger
    {...props}
    className={twMerge(
      'grid size-11 cursor-pointer place-items-center rounded-full border-0 bg-transparent p-0 text-inherit hover:bg-stock/15 focus-visible:outline-2 focus-visible:outline-offset-2 data-popup-open:bg-stock/15',
      className
    )}
  />
);

export default SelectTrigger;
