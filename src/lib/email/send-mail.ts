import nodemailer from 'nodemailer';
import type SMTPTransport from 'nodemailer/lib/smtp-transport';

function readEnv(name: string): string | undefined {
  const raw = process.env[name];
  if (!raw) return undefined;

  const value = raw.trim();
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1).trim();
  }

  return value;
}

function isValidEmail(value?: string): value is string {
  if (!value) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export interface SmtpConfigStatus {
  configured: boolean;
  host?: string;
  port?: number;
  secure?: boolean;
  user?: string;
  from?: string;
  missing: string[];
}

function getSmtpConfig() {
  const host = readEnv('SMTP_HOST');
  const port = Number(readEnv('SMTP_PORT') || 587);
  const secure = String(readEnv('SMTP_SECURE') || 'false').toLowerCase() === 'true';
  const user = readEnv('SMTP_USER');
  const pass = readEnv('SMTP_PASS');
  const from = readEnv('SMTP_FROM') || user;

  if (!host || !port || !user || !pass || !from) {
    return null;
  }

  return { host, port, secure, user, pass, from };
}

export function getSmtpConfigStatus(): SmtpConfigStatus {
  const missing: string[] = [];
  if (!readEnv('SMTP_HOST')) missing.push('SMTP_HOST');
  if (!readEnv('SMTP_USER')) missing.push('SMTP_USER');
  if (!readEnv('SMTP_PASS')) missing.push('SMTP_PASS');
  if (!readEnv('SMTP_FROM') && !readEnv('SMTP_USER')) missing.push('SMTP_FROM');

  const config = getSmtpConfig();
  if (!config) {
    return { configured: false, missing };
  }

  return {
    configured: true,
    host: config.host,
    port: config.port,
    secure: config.secure,
    user: config.user,
    from: config.from,
    missing: [],
  };
}

function formatFromAddress(from: string): string {
  const trimmed = from.trim();
  if (trimmed.includes('<')) return trimmed;
  return `Bright Sprouts Learning <${trimmed}>`;
}

function createTransporter() {
  const config = getSmtpConfig();
  if (!config) return null;

  const transportOptions: SMTPTransport.Options = {
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: {
      user: config.user,
      pass: config.pass,
    },
  };

  // Port 587 typically uses STARTTLS (not SSL from the start).
  if (!config.secure && config.port === 587) {
    transportOptions.requireTLS = true;
  }

  return {
    config,
    transporter: nodemailer.createTransport(transportOptions),
  };
}

function formatMailError(error: unknown): string {
  if (error instanceof Error) {
    const extra = (error as Error & { code?: string; response?: string }).code;
    const response = (error as Error & { response?: string }).response;
    return [error.message, extra, response].filter(Boolean).join(' — ');
  }
  return 'Unknown email error';
}

export function isSmtpConfigured(): boolean {
  return getSmtpConfig() !== null;
}

export async function verifySmtpConnection(): Promise<void> {
  const mail = createTransporter();
  if (!mail) {
    throw new Error(
      `SMTP is not fully configured. Missing: ${getSmtpConfigStatus().missing.join(', ') || 'unknown'}`,
    );
  }

  try {
    await mail.transporter.verify();
  } catch (error) {
    throw new Error(`SMTP connection failed: ${formatMailError(error)}`);
  }
}

export async function sendSiteEmail(options: {
  to?: string;
  replyTo?: string;
  subject: string;
  text: string;
}): Promise<void> {
  if (!isValidEmail(options.to)) {
    return;
  }

  await sendSiteEmailRequired({
    to: options.to,
    replyTo: options.replyTo,
    subject: options.subject,
    text: options.text,
  });
}

export async function sendSiteEmailRequired(options: {
  to: string;
  replyTo?: string;
  subject: string;
  text: string;
}): Promise<void> {
  if (!isValidEmail(options.to)) {
    throw new Error('Invalid recipient email.');
  }

  const mail = createTransporter();
  if (!mail) {
    throw new Error(
      'Email is not configured. Add SMTP_HOST, SMTP_USER, SMTP_PASS, and SMTP_FROM to .env.local, then restart the dev server.',
    );
  }

  try {
    await mail.transporter.sendMail({
      from: formatFromAddress(mail.config.from),
      to: options.to,
      replyTo: options.replyTo,
      subject: options.subject,
      text: options.text,
    });
  } catch (error) {
    throw new Error(formatMailError(error));
  }
}

export async function sendBulkSiteEmail(options: {
  recipients: string[];
  replyTo?: string;
  subject: string;
  text: string;
}): Promise<{ sent: number; failed: number; failures: string[] }> {
  const uniqueRecipients = [
    ...new Set(
      options.recipients.map((email) => email.trim().toLowerCase()).filter(isValidEmail),
    ),
  ];

  if (uniqueRecipients.length === 0) {
    throw new Error('No valid subscriber emails to send to.');
  }

  if (!isSmtpConfigured()) {
    throw new Error('Email is not configured. Add SMTP settings to your environment.');
  }

  await verifySmtpConnection();

  let sent = 0;
  const failures: string[] = [];

  for (const recipient of uniqueRecipients) {
    try {
      await sendSiteEmailRequired({
        to: recipient,
        replyTo: options.replyTo,
        subject: options.subject,
        text: options.text,
      });
      sent += 1;
    } catch (error) {
      failures.push(`${recipient}: ${formatMailError(error)}`);
    }
  }

  if (sent === 0) {
    throw new Error(failures[0] || 'Failed to send to all recipients.');
  }

  return {
    sent,
    failed: failures.length,
    failures,
  };
}
