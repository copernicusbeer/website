import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';

import Anchor from './Anchor';

it.each(['https://etherscan.io', 'http://example.org', '//example.org'])(
  'opens %s in a separate tab',
  (href) => {
    const html = renderToStaticMarkup(<Anchor href={href}>Link</Anchor>);

    expect(html).toContain('target="_blank"');
    expect(html).toContain('rel="noopener noreferrer"');
  }
);

it.each(['/nl/order/', '#main', 'mailto:info@example.org'])(
  'keeps the default behavior for %s',
  (href) => {
    const html = renderToStaticMarkup(<Anchor href={href}>Link</Anchor>);

    expect(html).not.toContain('target=');
  }
);
