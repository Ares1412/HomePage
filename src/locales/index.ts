import simplified from './zh-hans';
import traditional from './zh-hant';
import japanese from './ja';
import english from './en';

export const messages = {
  'zh-Hans': simplified,
  'zh-Hant': traditional,
  ja: japanese,
  en: english,
};

export type Locale = keyof typeof messages;
export const locales = Object.keys(messages) as Locale[];
export const defaultLocale: Locale = 'zh-Hans';

export function localeSlug(locale: Locale) {
  return locale === defaultLocale ? undefined : locale.toLowerCase();
}

export function localeUrl(locale: Locale) {
  const slug = localeSlug(locale);
  return import.meta.env.BASE_URL + (slug ? slug + '/' : '');
}
