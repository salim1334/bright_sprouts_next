'use client';

import { Suspense } from 'react';
import type { SiteTheme } from '@/lib/content/themes';
import { useActiveTheme } from '@/lib/content/use-active-theme';
import ThemeStyles from '@/components/ThemeStyles';

function ThemeStylesInner({ storedTheme }: { storedTheme: SiteTheme }) {
  const theme = useActiveTheme(storedTheme);
  return <ThemeStyles theme={theme} />;
}

export default function SiteThemeStyles({ theme }: { theme: SiteTheme }) {
  return (
    <Suspense fallback={<ThemeStyles theme={theme} />}>
      <ThemeStylesInner storedTheme={theme} />
    </Suspense>
  );
}
