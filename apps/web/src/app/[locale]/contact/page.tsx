import { type Locale, NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';

import ContactForm from '@/app/_contact/components/ContactForm';
import InfoLayout from '@/app/_pages/components/InfoLayout';
import getPageMetadata from '@/app/_seo/utils/getPageMetadata';

interface Props {
  params: Promise<{ locale: Locale }>;
}

/**
 * Get the localized contact page title.
 *
 * @param props - The route parameters.
 * @returns The page metadata.
 */
export const generateMetadata = async ({ params }: Props) =>
  getPageMetadata((await params).locale, 'contact');

const Page = async ({ params }: Props) => {
  const { locale } = await params;
  const { Contact, Form } = await getMessages({ locale });

  return (
    <InfoLayout locale={locale} slug="contact">
      <NextIntlClientProvider locale={locale} messages={{ Contact, Form }}>
        <ContactForm />
      </NextIntlClientProvider>
    </InfoLayout>
  );
};

export default Page;
