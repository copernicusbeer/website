import LABEL_CODES from '@/app/_content/data/labelCodes';

import pages from './pages';

const qrPaths = LABEL_CODES.map(({ code }) => `qr${code}` as const);

const paths = [...Object.keys(pages), 'about', 'manifest', 'qr', ...qrPaths];

export default paths;
