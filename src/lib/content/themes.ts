export const SITE_THEMES = [
  { id: 'maincolors', label: 'Main Colors (Purple)' },
  { id: 'school', label: 'School (Blue)' },
  { id: 'nanny', label: 'Nanny (Blue)' },
  { id: 'toddler', label: 'Toddler (Blue)' },
  { id: 'playground', label: 'Playground (Dark Green)' },
  { id: 'games', label: 'Games (Purple)' },
  { id: 'childhood', label: 'Childhood (Dark Blue)' },
] as const;

export type SiteTheme = (typeof SITE_THEMES)[number]['id'];

export const DEFAULT_SITE_THEME: SiteTheme = 'maincolors';

export function isSiteTheme(value: string): value is SiteTheme {
  return SITE_THEMES.some((theme) => theme.id === value);
}

export function getThemeStylesheetHref(theme: SiteTheme): string {
  return `/styles/${theme}.css`;
}
