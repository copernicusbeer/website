import { NumberField } from '@base-ui/react/number-field';

import twMerge from '@/app/_ui/utils/twMerge';

type Props = Omit<NumberField.Increment.Props, 'className'> & {
  direction: 'increment' | 'decrement';
  className?: string;
};

const NumberStep = ({ direction, className, ...props }: Props) => {
  const Step =
    direction === 'increment' ? NumberField.Increment : NumberField.Decrement;

  return (
    <Step
      {...props}
      className={twMerge(
        'flex size-11 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-ink enabled:hover:bg-ink enabled:hover:text-stock disabled:opacity-30',
        className
      )}
    />
  );
};

export default NumberStep;
