import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
  // A list of all locales that are supported
  locales: [
    'en',
    'pt',
    'es',
    'fr',
    'de',
    'it',
    'nl',
    'ar',
    'zh',
    'ja',
    'ko',
    'hi',
    'tr',
    'ru',
    'sv',
    'pl',
    'id',
    'th',
    'vi',
    'ur',
  ],

  // Used when no locale matches
  defaultLocale: 'pt',
  localePrefix: 'as-needed',
});

export const config = {
  // Match only internationalized pathnames
  matcher: ['/', '/(pt|en|es|fr|de|it|nl|ar|zh|ja|ko|hi|tr|ru|sv|pl|id|th|vi|ur)/:path*'],
};
