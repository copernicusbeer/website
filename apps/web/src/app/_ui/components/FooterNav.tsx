import type { ReactNode } from 'react';

interface Props {
  label: string;
  children: ReactNode;
}

const FooterNav = ({ label, children }: Props) => (
  <nav
    aria-label={label}
    className="flex flex-col items-start gap-3 text-base font-semibold compact:text-[15px]"
  >
    <strong className="mb-1 font-mono text-xs font-medium tracking-widest uppercase opacity-75">
      {label}
    </strong>
    {children}
  </nav>
);

export default FooterNav;
