import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group';

import twMerge from '@/app/_ui/utils/twMerge';

type Props = Omit<BaseRadioGroup.Props, 'className'> & { className?: string };

const RadioGroup = ({ className, ...props }: Props) => (
  <BaseRadioGroup
    {...props}
    className={twMerge('flex flex-wrap gap-2', className)}
  />
);

export default RadioGroup;
