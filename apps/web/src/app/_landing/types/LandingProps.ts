import type routing from '@/i18n/routing';

export default interface LandingProps {
  locale: (typeof routing.locales)[number];
}
