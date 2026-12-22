/*
  One place that turns a language into everything <head> needs: localized
  title and description, canonical + hreflang, Open Graph, Twitter and
  JSON-LD.
*/
import { SITE } from '../content.js';
import { translate } from './i18n.js';
import { LANGS, localeOf } from './locales.js';

const KEYWORDS = 'language practice AI, roleplay language learning, grammar correction, vocabulary flashcards, language tutor, speak a language, bring your own AI';
const EN_SOCIAL_DESC = 'Roleplay real scenes, read short stories, drill vocabulary and get grammar coaching — with on-device speech.';
const EN_JSONLD_DESC = 'A language practice partner in your browser: real-world roleplay that adapts to your level, short stories and quizzes, vocabulary with nuance notes and flashcards, and grammar coaching on tense, structure and politeness.';

/** Absolute URL on the deployed site for an app-relative path. */
export function absoluteUrl(path = '/') {
  const clean = String(path).replace(/^\/+/, '');
  return clean ? `${SITE.url}/${clean}` : `${SITE.url}/`;
}

function localizedUrl(lang) {
  const locale = localeOf(lang);
  return absoluteUrl(locale.prefix ? `/${locale.prefix}/` : '/');
}

export function buildSeo(lang) {
  const locale = localeOf(lang);
  const title = translate(lang, 'meta.title');
  const description = translate(lang, 'meta.desc');
  const socialDescription = lang === 'en' ? EN_SOCIAL_DESC : description;
  const jsonLdDescription = lang === 'en' ? EN_JSONLD_DESC : description;
  const canonical = localizedUrl(lang);

  const alternates = [
    ...LANGS.map((l) => ({ hreflang: l.hreflang, href: localizedUrl(l.code) })),
    { hreflang: 'x-default', href: localizedUrl('en') },
  ];

  const image = {
    url: absoluteUrl('/og-image.png'),
    width: 1200,
    height: 630,
    type: 'image/png',
    alt: 'Lingo AI — a language practice partner in your browser: roleplay, stories, vocabulary and grammar coaching.',
  };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    url: canonical,
    inLanguage: locale.hreflang,
    name: SITE.name,
    description: jsonLdDescription,
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    featureList: [
      'Levelled roleplay scenes with an in-character partner',
      'Short stories with quizzes and full translations',
      'Vocabulary lists with nuance notes and flashcards',
      'Grammar coaching on tense, structure and register',
      'On-device speech: browser voices out, Whisper dictation in',
      'Bring your own OpenAI-compatible AI endpoint',
      'Private by default — chats stay in this browser',
    ],
  };

  return {
    lang,
    htmlLang: locale.htmlLang,
    dir: locale.dir,
    title,
    description,
    socialDescription,
    keywords: KEYWORDS,
    author: SITE.author,
    robots: 'index, follow',
    canonical,
    alternates,
    siteName: SITE.author,
    ogLocale: locale.ogLocale,
    ogLocaleAlternates: LANGS.map((l) => l.ogLocale),
    image,
    jsonLd,
  };
}
