export const locales = ['en', 'ru'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';
export const LOCALE_COOKIE = 'lang';

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

/** English lives at the root, Russian under /ru. Accepts paths like `/`, `/#projects` or `/projects/x`. */
export function localePath(locale: Locale, path: string) {
  if (locale === defaultLocale) return path;
  if (path === '/') return `/${locale}`;
  if (path.startsWith('/#')) return `/${locale}${path.slice(1)}`;
  return `/${locale}${path}`;
}

/** The same page in another locale, given the current browser pathname. */
export function switchLocalePath(pathname: string, to: Locale) {
  const bare = pathname.replace(/^\/(en|ru)(?=\/|$)/, '') || '/';
  return localePath(to, bare);
}
