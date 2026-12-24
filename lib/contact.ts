export interface ContactMessage {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export type ContactField = keyof ContactMessage;

export type ValidationResult =
  | { ok: true; data: ContactMessage }
  | { ok: false; errors: Partial<Record<ContactField, string>> };

export const LIMITS = { name: 100, email: 254, phone: 40, message: 5000 } as const;

// Deliberately simple and linear; length is checked before the pattern runs.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[0-9+()/\s.-]*$/;

const asText = (value: unknown): string => (typeof value === 'string' ? value.trim() : '');

// Header fields must stay on one line.
const singleLine = (value: string): string => value.replace(/[\r\n\t]+/g, ' ');

export const validateContact = (input: unknown): ValidationResult => {
  const body = (typeof input === 'object' && input !== null ? input : {}) as Record<string, unknown>;
  const data: ContactMessage = {
    name: singleLine(asText(body.name)),
    email: asText(body.email),
    phone: singleLine(asText(body.phone)),
    message: asText(body.message),
  };
  const errors: Partial<Record<ContactField, string>> = {};

  if (!data.name) errors.name = 'Bitte geben Sie Ihren Namen an.';
  else if (data.name.length > LIMITS.name) errors.name = 'Der Name ist zu lang.';

  if (!data.email) errors.email = 'Bitte geben Sie Ihre E-Mail-Adresse an.';
  else if (data.email.length > LIMITS.email || !EMAIL_PATTERN.test(data.email))
    errors.email = 'Bitte geben Sie eine gültige E-Mail-Adresse an.';

  if (data.phone.length > LIMITS.phone || !PHONE_PATTERN.test(data.phone))
    errors.phone = 'Bitte geben Sie eine gültige Telefonnummer an.';

  if (!data.message) errors.message = 'Bitte schreiben Sie uns eine Nachricht.';
  else if (data.message.length > LIMITS.message)
    errors.message = `Die Nachricht darf höchstens ${LIMITS.message} Zeichen lang sein.`;

  return Object.keys(errors).length > 0 ? { ok: false, errors } : { ok: true, data };
};

export const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

// Fixed-window limiter. State lives in one server instance, so on serverless hosting it slows
// down abuse per instance rather than enforcing a global quota.
export const createRateLimiter = (max: number, windowMs: number, maxKeys = 5000) => {
  const hits = new Map<string, { count: number; resetAt: number }>();

  return (key: string, now = Date.now()): boolean => {
    const entry = hits.get(key);
    if (!entry || entry.resetAt <= now) {
      if (hits.size >= maxKeys) {
        for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k);
        if (hits.size >= maxKeys) hits.clear();
      }
      hits.set(key, { count: 1, resetAt: now + windowMs });
      return true;
    }
    entry.count += 1;
    return entry.count <= max;
  };
};
