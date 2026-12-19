import { defaultLocale, type Locale } from '../config/site';

export const locales: Locale[] = ['fa', 'en'];

export function isLocale(value: string | undefined): value is Locale {
  return value === 'fa' || value === 'en';
}

export function dirFor(locale: Locale): 'rtl' | 'ltr' {
  return locale === 'fa' ? 'rtl' : 'ltr';
}

/** Prefix a site-root path with Astro's configured BASE_URL. */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL;
  const clean = path.replace(/^\//, '');
  return `${base}${clean}`;
}

export function localePath(locale: Locale, path = ''): string {
  const suffix = path.replace(/^\//, '').replace(/\/$/, '');
  const joined = suffix ? `${locale}/${suffix}/` : `${locale}/`;
  return withBase(joined);
}

export function switchLocalePath(pathname: string, target: Locale): string {
  const swapped = pathname.replace(/\/(fa|en)(?=\/|$)/, `/${target}`);
  if (swapped === pathname) {
    return localePath(target);
  }
  return swapped.endsWith('/') || swapped.includes('.') ? swapped : `${swapped}/`;
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'fa' ? 'en' : 'fa';
}

export { defaultLocale };
