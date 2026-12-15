/**
 * Check the sender details shared by the two forms.
 *
 * @param data - Untrusted form data.
 * @returns Valid sender details and remaining fields, or null.
 */
const parseSender = (data: unknown) => {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return null;

  const fields = data as Record<string, unknown>;
  const { name, email, website } = fields;

  if (
    website ||
    typeof name !== 'string' ||
    !name.trim() ||
    name.length > 100 ||
    /[\r\n]/.test(name) ||
    typeof email !== 'string' ||
    email.length > 254 ||
    !/^[^\s@,;<>:"()\\]+@([a-z0-9-]+\.)+[a-z]{2,}$/i.test(email)
  )
    return null;

  return { name: name.trim(), email, fields };
};

export default parseSender;
