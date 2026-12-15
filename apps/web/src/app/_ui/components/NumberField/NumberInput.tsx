import { NumberField as BaseNumberField } from '@base-ui/react/number-field';

import twMerge from '@/app/_ui/utils/twMerge';

type Props = Omit<BaseNumberField.Input.Props, 'className'> & {
  className?: string;
};

const NumberInput = ({ className, ...props }: Props) => (
  <BaseNumberField.Input
    {...props}
    className={twMerge(
      'w-10 border-0 bg-transparent p-0 text-center font-mono text-base text-ink',
      className
    )}
  />
);

export default NumberInput;
