import { sendBulkSiteEmail } from '@/lib/email/send-mail';
import { listNewsletterSubscribers } from '@/lib/newsletter/subscribers';

export interface NewsletterBroadcastInput {
  subject: string;
  message: string;
  replyTo?: string;
}

export async function sendNewsletterBroadcast(input: NewsletterBroadcastInput) {
  const subject = input.subject?.trim();
  const message = input.message?.trim();

  if (!subject) {
    throw new Error('Subject is required.');
  }

  if (!message) {
    throw new Error('Message is required.');
  }

  const subscribers = await listNewsletterSubscribers();
  const activeEmails = subscribers
    .filter((sub) => sub.status === 'active')
    .map((sub) => sub.email);

  if (activeEmails.length === 0) {
    throw new Error('No active subscribers to send to.');
  }

  const body = [
    message,
    '',
    '—',
    'Bright Sprouts Learning',
    'You received this email because you subscribed to our newsletter.',
  ].join('\n');

  return sendBulkSiteEmail({
    recipients: activeEmails,
    replyTo: input.replyTo,
    subject,
    text: body,
  });
}
