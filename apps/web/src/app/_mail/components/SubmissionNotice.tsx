import { type ComponentPropsWithoutRef, useEffect, useRef } from 'react';

import twMerge from '@/app/_ui/utils/twMerge';

const SubmissionNotice = ({
  className,
  ...props
}: ComponentPropsWithoutRef<'div'>) => {
  const notice = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    notice.current?.focus({ preventScroll: true });
  }, []);

  return (
    <div
      {...props}
      ref={notice}
      tabIndex={-1}
      role="status"
      className={twMerge(
        'grid content-center text-center outline-none',
        className
      )}
    />
  );
};

export default SubmissionNotice;
