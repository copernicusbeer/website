import { NumberField as BaseNumberField } from '@base-ui/react/number-field';

import twMerge from '@/app/_ui/utils/twMerge';

type Props = Omit<BaseNumberField.Root.Props, 'className'> & {
  className?: string;
};

const NumberField = ({ className, ...props }: Props) => (
  <BaseNumberField.Root
    {...props}
    className={twMerge('flex items-center rounded-full bg-ink/10', className)}
  />
);

export default NumberField;
