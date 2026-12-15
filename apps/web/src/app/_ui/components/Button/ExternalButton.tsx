import { IconArrowUpRight } from '@tabler/icons-react';
import type { ComponentProps } from 'react';

import Button from './Button';
import ButtonContent from './ButtonContent';

type Props = Extract<ComponentProps<typeof Button>, { href: string }>;

const ExternalButton = ({ children, ...props }: Props) => (
  <Button {...props}>
    <ButtonContent
      contentRight={<IconArrowUpRight size="1.35em" stroke={1.9} />}
    >
      {children}
    </ButtonContent>
  </Button>
);

export default ExternalButton;
