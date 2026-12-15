import type { ComponentProps } from 'react';

const Anchor = ({ href, ...props }: ComponentProps<'a'>) => {
  const external = /^(?:https?:)?\/\//i.test(href ?? '');

  return (
    <a
      href={href}
      {...props}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
    />
  );
};

export default Anchor;
