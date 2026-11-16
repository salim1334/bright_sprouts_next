'use client';

import { Suspense } from 'react';
import type { SiteTheme } from '@/lib/content/themes';
import { useActiveTheme } from '@/lib/content/use-active-theme';
import ThemeStyles from '@/components/ThemeStyles';

interface SiteThemeStylesProps {
  theme: SiteTheme;
  /** When set (e.g. admin panel), use this theme instead of URL ?previewTheme= */
  previewTheme?: SiteTheme;
}

function ThemeStylesInner({
  storedTheme,
  previewTheme,
}: {
  storedTheme: SiteTheme;
  previewTheme?: SiteTheme;
}) {
  const themeFromUrl = useActiveTheme(storedTheme);
  const theme = previewTheme ?? themeFromUrl;
  return <ThemeStyles theme={theme} />;
}

export default function SiteThemeStyles({
  theme,
  previewTheme,
}: SiteThemeStylesProps) {
  const resolvedPreview = previewTheme ?? theme;

  return (
    <Suspense fallback={<ThemeStyles theme={resolvedPreview} />}>
      <ThemeStylesInner storedTheme={theme} previewTheme={previewTheme} />
    </Suspense>
  );
}
