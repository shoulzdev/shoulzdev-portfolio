export const LIMITS = { name: 100, email: 200, subject: 150, message: 4000 } as const;

export interface ContactInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type FieldErrors = Partial<Record<keyof ContactInput, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Shared by the client form and the API route so both enforce identical rules. */
export function validateContact(input: Partial<Record<keyof ContactInput, unknown>>): {
  data?: ContactInput;
  errors?: FieldErrors;
} {
  const s = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const data: ContactInput = {
    name: s(input.name),
    email: s(input.email),
    subject: s(input.subject),
    message: s(input.message),
  };
  const errors: FieldErrors = {};

  if (!data.name) errors.name = "Please enter your name.";
  else if (data.name.length > LIMITS.name) errors.name = `Keep your name under ${LIMITS.name} characters.`;

  if (!data.email) errors.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(data.email) || data.email.length > LIMITS.email) errors.email = "That email address doesn't look right.";

  if (!data.subject) errors.subject = "Please add a subject.";
  else if (data.subject.length > LIMITS.subject) errors.subject = `Keep the subject under ${LIMITS.subject} characters.`;

  if (data.message.length < 10) errors.message = "Please write at least a couple of sentences.";
  else if (data.message.length > LIMITS.message) errors.message = `Keep the message under ${LIMITS.message} characters.`;

  return Object.keys(errors).length ? { errors } : { data };
}
