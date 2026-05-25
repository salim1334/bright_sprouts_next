import { NextResponse } from 'next/server';
import { getSiteContent, saveSiteContent } from '@/lib/content/get-content';
import { verifyAdminRequest } from '@/lib/firebase/verify-admin';
import type { SiteContent } from '@/types/site-content';

export async function GET() {
  const content = await getSiteContent();
  return NextResponse.json(content);
}

export async function PUT(request: Request) {
  try {
    await verifyAdminRequest(request);
    const content = (await request.json()) as SiteContent;
    await saveSiteContent(content);
    return NextResponse.json({ success: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unauthorized';
    return NextResponse.json({ error: message }, { status: 401 });
  }
}
