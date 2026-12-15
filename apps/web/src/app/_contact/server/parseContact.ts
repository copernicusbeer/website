import parseSender from '@/app/_mail/server/parseSender';

/**
 * Prepare the contact message as plain text.
 *
 * @param data - Submitted fields.
 * @returns A validated message or null.
 */
const parseContact = (data: unknown) => {
  const sender = parseSender(data);

  if (!sender) return null;

  const { name, email, fields } = sender;
  const message = fields.message;

  if (typeof message !== 'string' || !message.trim() || message.length > 2000)
    return null;

  return {
    replyTo: email,
    text: `Name: ${name}\nEmail: ${email}\n\n${message.trim()}`
  };
};

export default parseContact;
