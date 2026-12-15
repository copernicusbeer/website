import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const devHost = process.env.DEV_HOST;

const config: NextConfig = {
  allowedDevOrigins: devHost ? [devHost] : [],
  serverExternalPackages: ['nodemailer'],
  experimental: { globalNotFound: true },
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false
};
export default createNextIntlPlugin()(config);
