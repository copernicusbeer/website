import { Select as BaseSelect } from '@base-ui/react/select';
import { IconCheck } from '@tabler/icons-react';

import twMerge from '@/app/_ui/utils/twMerge';

type Props = Omit<BaseSelect.Item.Props, 'className'> & { className?: string };

const SelectItem = ({ children, className, ...props }: Props) => (
  <BaseSelect.Item
    {...props}
    className={twMerge(
      'flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-full px-3 font-mono text-[15px] font-medium outline-none select-none data-highlighted:bg-stock/20 data-selected:bg-stock data-selected:text-ink',
      className
    )}
  >
    <BaseSelect.ItemText>{children}</BaseSelect.ItemText>
    <BaseSelect.ItemIndicator>
      <IconCheck aria-hidden="true" size={17} stroke={2.3} className="block" />
    </BaseSelect.ItemIndicator>
  </BaseSelect.Item>
);

export default SelectItem;
