import { Input as BaseInput } from '@base-ui/react/input';
import type { ComponentProps } from 'react';

import inputStyles from '@/app/_ui/components/Input/inputStyles';
import twMerge from '@/app/_ui/utils/twMerge';

const Input = ({ className, ...props }: ComponentProps<'input'>) => (
  <BaseInput {...props} className={twMerge(inputStyles, className)} />
);

export default Input;
