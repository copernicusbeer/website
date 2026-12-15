import type { ComponentProps } from 'react';

import inputStyles from '@/app/_ui/components/Input/inputStyles';
import twMerge from '@/app/_ui/utils/twMerge';

const TextArea = ({ className, ...props }: ComponentProps<'textarea'>) => (
  <textarea
    {...props}
    className={twMerge(inputStyles, 'resize-y', className)}
  />
);

export default TextArea;
