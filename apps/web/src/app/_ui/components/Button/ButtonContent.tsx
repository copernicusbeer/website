import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  contentLeft?: ReactNode;
  contentRight?: ReactNode;
}

const ButtonContent = ({ children, contentLeft, contentRight }: Props) => (
  <>
    {contentLeft && (
      <span className="flex shrink-0" aria-hidden="true">
        {contentLeft}
      </span>
    )}
    <span className="cta">{children}</span>
    {contentRight && (
      <span className="flex shrink-0" aria-hidden="true">
        {contentRight}
      </span>
    )}
  </>
);

export default ButtonContent;
