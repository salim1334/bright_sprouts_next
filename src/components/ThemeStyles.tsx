'use client';

import { useLayoutEffect } from 'react';
import {
  DEFAULT_SITE_THEME,
  getThemeStylesheetHref,
  type SiteTheme,
} from '@/lib/content/themes';

const THEME_LINK_ID = 'site-theme-stylesheet';

interface ThemeStylesProps {
  theme?: SiteTheme;
}

export default function ThemeStyles({ theme = DEFAULT_SITE_THEME }: ThemeStylesProps) {
  useLayoutEffect(() => {
    const href = getThemeStylesheetHref(theme);
    let link = document.getElementById(THEME_LINK_ID) as HTMLLinkElement | null;

    if (!link) {
      link = document.createElement('link');
      link.id = THEME_LINK_ID;
      link.rel = 'stylesheet';
      document.head.appendChild(link);
    }

    link.setAttribute('href', href);
  }, [theme]);

  return null;
}
