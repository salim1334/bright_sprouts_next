import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';
import {
  getSiteContent,
  saveSiteContent,
  SITE_CONTENT_CACHE_TAG,
} from '@/lib/content/get-content';
import { verifyAdminRequest } from '@/lib/firebase/verify-admin';
import type { SiteContent } from '@/types/site-content';

function revalidateSitePages() {
  try {
    revalidateTag(SITE_CONTENT_CACHE_TAG, 'max');
    revalidatePath('/', 'layout');
    revalidatePath('/');
    revalidatePath('/career');
    revalidatePath('/sitemap.xml');
  } catch (error) {
    console.warn('Cache revalidation skipped:', error);
  }
}

export async function GET() {
  try {
    const content = await getSiteContent();
    return NextResponse.json(content);
  } catch (error) {
    console.error('GET /api/content failed:', error);
    const message = error instanceof Error ? error.message : 'Failed to load content';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    await verifyAdminRequest(request);
    const content = (await request.json()) as SiteContent;
    await saveSiteContent(content);
    revalidateSitePages();
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('PUT /api/content failed:', error);
    const message = error instanceof Error ? error.message : 'Save failed';
    const isAuthError =
      message.includes('authorization') ||
      message.includes('authorized') ||
      message.includes('Unauthorized') ||
      message.includes('token');
    return NextResponse.json(
      { error: message },
      { status: isAuthError ? 401 : 500 },
    );
  }
}
