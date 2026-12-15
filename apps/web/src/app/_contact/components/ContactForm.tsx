'use client';

import { IconSend } from '@tabler/icons-react';
import { useLocale, useTranslations } from 'next-intl';

import SITE_LINKS from '@/app/_content/data/siteLinks';
import SenderFields from '@/app/_mail/components/SenderFields';
import SubmissionNotice from '@/app/_mail/components/SubmissionNotice';
import useSubmission from '@/app/_mail/hooks/useSubmission';
import Button from '@/app/_ui/components/Button/Button';
import ButtonContent from '@/app/_ui/components/Button/ButtonContent';
import TextArea from '@/app/_ui/components/TextArea/TextArea';
import TextLink from '@/app/_ui/components/TextLink';
import Typography from '@/app/_ui/components/Typography/Typography';

import MailOrbit from './MailOrbit';

const ContactForm = () => {
  const locale = useLocale();
  const t = useTranslations();
  const { send, status } = useSubmission('contact');

  if (status === 'success' || status === 'preview')
    return (
      <SubmissionNotice className="message-sent min-h-[72svh]">
        <MailOrbit />
        <div className="enter-copy">
          <Typography as="h1" variant="displayPage">
            {t('Contact.success')}
          </Typography>
          <Typography
            as="p"
            variant="bodyMd"
            className="mx-auto mb-7 max-w-[36ch]"
          >
            {t(status === 'preview' ? 'Form.preview' : 'Contact.body')}
          </Typography>
          <TextLink direction="left" href={`/${locale}/`}>
            {t('Form.home')}
          </TextLink>
        </div>
      </SubmissionNotice>
    );

  return (
    <div className="grid min-h-[72svh] grid-cols-2 items-center gap-section compact:grid-cols-1 compact:gap-8">
      <div className="enter-copy">
        <Typography as="h1" variant="displayPage">
          {t('Contact.title')}
        </Typography>
        <Typography as="p" variant="lead" className="mt-0 mb-6 max-w-[33ch]">
          {t('Contact.intro')}
        </Typography>
        <TextLink
          href={SITE_LINKS.email}
          direction="mail"
          className="text-base"
        >
          info@copernicusbeer.xyz
        </TextLink>
        <section className="mt-9 max-w-[38ch]">
          <Typography as="h2" variant="headingXs">
            {t('Contact.event')}
          </Typography>
          <Typography as="p" variant="bodyMd" className="mt-2 mb-4 text-base">
            {t('Contact.eventBody')}
          </Typography>
          <TextLink href="#message" className="text-base">
            {t('Contact.eventAction')}
          </TextLink>
        </section>
        <div className="mt-6 max-w-80 compact:hidden">
          <MailOrbit />
        </div>
      </div>
      <form
        action="/api/contact/"
        method="post"
        className="grid gap-5 text-base font-bold"
        onSubmit={(event) => {
          event.preventDefault();

          if (status !== 'pending') send(new FormData(event.currentTarget));
        }}
      >
        <fieldset
          disabled={status === 'pending'}
          className="m-0 grid min-w-0 gap-5 border-0 p-0"
        >
          <SenderFields name={t('Form.name')} email={t('Form.email')} />
          <label>
            {t('Contact.message')}
            <TextArea
              id="message"
              name="message"
              rows={6}
              required
              maxLength={2000}
            />
          </label>
          <Button type="submit" className="w-fit">
            <ButtonContent contentRight={<IconSend size={20} />}>
              {t(status === 'pending' ? 'Form.pending' : 'Contact.submit')}
            </ButtonContent>
          </Button>
        </fieldset>
        {(status === 'error' || status === 'invalid') && (
          <div role="alert">{t(`Contact.${status}`)}</div>
        )}
      </form>
    </div>
  );
};

export default ContactForm;
