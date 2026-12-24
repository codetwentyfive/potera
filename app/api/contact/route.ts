import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { createRateLimiter, escapeHtml, validateContact } from '@/lib/contact';
import { site } from '@/lib/site';

export const runtime = 'nodejs';

const MAX_BODY_BYTES = 20_000;
const allowRequest = createRateLimiter(5, 60 * 60 * 1000);

const clientIp = (request: Request): string => {
  // On Vercel the platform sets these headers itself; client-supplied values are overwritten.
  const forwarded = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  return request.headers.get('x-real-ip') ?? forwarded ?? 'unknown';
};

const json = (body: Record<string, unknown>, status: number) => NextResponse.json(body, { status });

// Browsers send Origin on cross-site POSTs; other sites must not submit the form for a visitor.
const isCrossSite = (request: Request): boolean => {
  const origin = request.headers.get('origin');
  if (!origin) return false;
  try {
    return new URL(origin).host !== request.headers.get('host');
  } catch {
    return true;
  }
};

export async function POST(request: Request) {
  if (isCrossSite(request)) {
    return json({ message: 'Ungültige Anfrage.' }, 403);
  }

  if (Number(request.headers.get('content-length')) > MAX_BODY_BYTES) {
    return json({ message: 'Die Anfrage ist zu groß.' }, 413);
  }

  const raw = await request.text();
  if (Buffer.byteLength(raw) > MAX_BODY_BYTES) {
    return json({ message: 'Die Anfrage ist zu groß.' }, 413);
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ message: 'Ungültige Anfrage.' }, 400);
  }

  // Honeypot: the field is hidden from people, so anything in it comes from a bot.
  // Answer as if it worked so the bot has nothing to adapt to.
  const honeypot = (body as Record<string, unknown> | null)?.confirmation;
  if (typeof honeypot === 'string' && honeypot.length > 0) {
    console.warn('Contact form: submission dropped by honeypot.');
    return json({ message: 'ok' }, 200);
  }

  const result = validateContact(body);
  if (!result.ok) {
    return json({ message: 'Bitte prüfen Sie Ihre Eingaben.', errors: result.errors }, 400);
  }

  // Counted only for valid submissions, so typos never lock a visitor out.
  if (!allowRequest(clientIp(request))) {
    return json({ message: 'Zu viele Anfragen. Bitte versuchen Sie es später erneut.' }, 429);
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error('Contact form: SMTP_HOST, SMTP_USER or SMTP_PASS is not set.');
    return json({ message: 'Der Versand ist derzeit nicht möglich.' }, 503);
  }

  const { name, email, phone, message } = result.data;
  const port = Number(SMTP_PORT) || 465;
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: SMTP_SECURE ? SMTP_SECURE === 'true' : port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  try {
    await transporter.sendMail({
      from: process.env.CONTACT_FROM || '"Potera Website" <info@poterareinigung.de>',
      to: process.env.CONTACT_TO || site.email,
      replyTo: { name, address: email },
      subject: 'Nachricht über das Kontaktformular',
      text: `Name: ${name}\nE-Mail: ${email}\nTelefon: ${phone || '–'}\n\n${message}\n`,
      html: `
        <h1>Nachricht über das Kontaktformular</h1>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>E-Mail:</strong> ${escapeHtml(email)}</p>
        <p><strong>Telefon:</strong> ${escapeHtml(phone || '–')}</p>
        <p style="white-space: pre-wrap">${escapeHtml(message)}</p>
      `,
    });
    return json({ message: 'ok' }, 200);
  } catch (error) {
    console.error('Contact form: sending failed.', error);
    return json({ message: 'Die Nachricht konnte nicht gesendet werden.' }, 502);
  }
}
