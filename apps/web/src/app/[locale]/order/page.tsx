import { type Locale, NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';

import OrderForm from '@/app/_order/components/OrderForm';
import InfoHero from '@/app/_pages/components/InfoHero';
import InfoLayout from '@/app/_pages/components/InfoLayout';
import getPageMetadata from '@/app/_seo/utils/getPageMetadata';

interface Props {
  params: Promise<{ locale: Locale }>;
}

/**
 * Get the localized order page title.
 *
 * @param props - The route parameters.
 * @returns The page metadata.
 */
export const generateMetadata = async ({ params }: Props) =>
  getPageMetadata((await params).locale, 'order');

const Page = async ({ params }: Props) => {
  const { locale } = await params;
  const { Order, Form } = await getMessages({ locale });

  return (
    <InfoLayout locale={locale} slug="order">
      <NextIntlClientProvider locale={locale} messages={{ Order, Form }}>
        <OrderForm>
          <InfoHero locale={locale} page="order" />
        </OrderForm>
      </NextIntlClientProvider>
    </InfoLayout>
  );
};

export default Page;
