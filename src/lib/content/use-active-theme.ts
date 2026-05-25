'use client';

import { useSearchParams } from 'next/navigation';
import { isSiteTheme, type SiteTheme } from '@/lib/content/themes';

export function useActiveTheme(storedTheme: SiteTheme): SiteTheme {
  const searchParams = useSearchParams();
  const previewTheme = searchParams.get('previewTheme');

  if (previewTheme && isSiteTheme(previewTheme)) {
    return previewTheme;
  }

  return storedTheme;
}
