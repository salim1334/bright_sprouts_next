import { createHmac, timingSafeEqual } from 'crypto';

const TOKEN_TTL_MS = 15 * 60 * 1000;

function getUploadSecret(): string {
  const secret =
    process.env.CAREER_UPLOAD_SECRET?.trim() ||
    process.env.ADMIN_SDK_PRIVATE_KEY?.trim() ||
    process.env.FIREBASE_PRIVATE_KEY?.trim();

  if (!secret) {
    throw new Error('Career upload secret is not configured.');
  }

  return secret;
}

function sign(payload: string): string {
  return createHmac('sha256', getUploadSecret()).update(payload).digest('base64url');
}

export function createCareerUploadToken(): string {
  const exp = Date.now() + TOKEN_TTL_MS;
  const payload = String(exp);
  const signature = sign(payload);
  return `${payload}.${signature}`;
}

export function verifyCareerUploadToken(token: string | null): boolean {
  if (!token) return false;

  const [payload, signature] = token.split('.');
  if (!payload || !signature) return false;

  const exp = Number(payload);
  if (!Number.isFinite(exp) || Date.now() > exp) return false;

  const expected = sign(payload);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);

  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}
