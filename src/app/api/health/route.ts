import { NextResponse } from 'next/server';
import {
  getAdminAllowedEmails,
  getAdminSdkClientEmail,
  getAdminSdkProjectId,
  isAdminSdkConfigured,
} from '@/lib/env/admin-sdk';

export async function GET() {
  return NextResponse.json({
    ok: true,
    adminConfigured: isAdminSdkConfigured(),
    projectId: getAdminSdkProjectId() ?? null,
    clientEmail: getAdminSdkClientEmail() ?? null,
    adminEmails: getAdminAllowedEmails().length,
    nodeEnv: process.env.NODE_ENV ?? null,
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? null,
  });
}
