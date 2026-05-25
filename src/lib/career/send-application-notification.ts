import { sendSiteEmail } from '@/lib/email/send-mail';
import type { CareerApplication } from '@/types/career-application';

function buildTextBody(application: CareerApplication): string {
  const data = application.data;
  return [
    'A new career application was submitted.',
    '',
    `Applicant: ${data.fullName}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    `Position: ${application.positionLabel}`,
    `Submitted: ${application.createdAt}`,
    '',
    `Start Date: ${data.start_date || 'N/A'}`,
    `Availability: ${data.availability || 'N/A'}`,
    `Salary Expectations: ${data.salary_expectations || 'N/A'}`,
    '',
    `Resume: ${data.resume_url || 'N/A'}`,
    `Cover Letter: ${data.cover_letter_url || 'N/A'}`,
    '',
    `Additional Comments: ${data.additional_comments || 'N/A'}`,
  ].join('\n');
}

export async function sendCareerApplicationNotification(
  application: CareerApplication,
  recipientEmail?: string,
): Promise<void> {
  await sendSiteEmail({
    to: recipientEmail,
    replyTo: application.data.email,
    subject: `New Career Application: ${application.positionLabel} - ${application.data.fullName}`,
    text: buildTextBody(application),
  });
}
