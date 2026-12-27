export const DEFAULT_LOCALE = 'en';

export const LOCALES = {
  en: { label: 'English', dir: 'ltr' },
  tr: { label: 'Türkçe', dir: 'ltr' },
} as const;

export type Locale = keyof typeof LOCALES;

export const localeList = Object.keys(LOCALES) as Locale[];

export const isLocale = (value: string): value is Locale => value in LOCALES;

const strings = {
  en: {
    'docs.title': 'Fluxa Wiki',
    'docs.search': 'Search the wiki...',
    'docs.searchLabel': 'Search the wiki',
    'docs.noMatches': 'No matches',
    'docs.noMatchesHint': 'Try a shorter or different term.',
    'docs.onThisPage': 'On this page',
    'docs.updated': 'Updated',
    'docs.previous': 'Previous',
    'docs.next': 'Next',
    'docs.useful': 'Was this page useful?',
    'docs.usefulSub': 'Report outdated steps, missing screenshots, or unclear wording.',
    'docs.edit': 'Edit this page',
    'docs.report': 'Report an issue',
    'docs.untranslatedTitle': 'Not translated yet',
    'docs.untranslatedBody': 'This page is only available in English. Translations are welcome.',
    'docs.outdatedTitle': 'Translation may be outdated',
    'docs.outdatedBody': 'The English version changed after this translation was last updated.',
    'docs.helpTranslate': 'Help translate this page',
    'nav.features': 'Features',
    'nav.docs': 'Wiki',
    'nav.tools': 'Tools',
    'nav.account': 'Account',
    'nav.menu': 'Open site menu',
    'nav.main': 'Main navigation',
    'nav.get': 'Get Fluxa',
    'docs.allPages': 'All pages',
    'docs.home': 'Wiki home',
    'nav.language': 'Language',
    'a11y.skip': 'Skip to content',
    'a11y.backToTop': 'Back to top',
    'section.start': 'Start here',
    'section.use': 'Using Fluxa',
    'section.help': 'Help',
    'section.advanced': 'Advanced',
    'preview.start': 'Try it live',
    'preview.starting': 'Starting Fluxa…',
    'preview.stop': 'Close live preview',
    'preview.failed': 'The live preview could not start. It needs a browser with WebGL.',
  },
  tr: {
    'docs.title': 'Fluxa Wiki',
    'docs.search': "Wiki'de ara...",
    'docs.searchLabel': "Wiki'de ara",
    'docs.noMatches': 'Sonuç yok',
    'docs.noMatchesHint': 'Daha kısa veya farklı bir terim deneyin.',
    'docs.onThisPage': 'Bu sayfada',
    'docs.updated': 'Güncellendi',
    'docs.previous': 'Önceki',
    'docs.next': 'Sonraki',
    'docs.useful': 'Bu sayfa işine yaradı mı?',
    'docs.usefulSub': 'Eskimiş adımları, eksik görselleri veya anlaşılmayan ifadeleri bildir.',
    'docs.edit': 'Bu sayfayı düzenle',
    'docs.report': 'Sorun bildir',
    'docs.untranslatedTitle': 'Henüz çevrilmedi',
    'docs.untranslatedBody': 'Bu sayfa şu an yalnızca İngilizce. Çeviri katkılarına açığız.',
    'docs.outdatedTitle': 'Çeviri eskimiş olabilir',
    'docs.outdatedBody': 'İngilizce sürüm, bu çeviri son güncellendikten sonra değişti.',
    'docs.helpTranslate': 'Bu sayfayı çevirmeye yardım et',
    'nav.features': 'Özellikler',
    'nav.docs': 'Wiki',
    'nav.tools': 'Araçlar',
    'nav.account': 'Hesap',
    'nav.menu': 'Menüyü aç',
    'nav.main': 'Ana gezinme',
    'nav.get': "Fluxa'yı indir",
    'docs.allPages': 'Tüm sayfalar',
    'docs.home': 'Wiki ana sayfası',
    'nav.language': 'Dil',
    'a11y.skip': 'İçeriğe geç',
    'a11y.backToTop': 'Başa dön',
    'section.start': 'Buradan başla',
    'section.use': "Fluxa'yı kullanma",
    'section.help': 'Yardım',
    'section.advanced': 'İleri düzey',
    'preview.start': 'Canlı dene',
    'preview.starting': 'Fluxa başlatılıyor…',
    'preview.stop': 'Canlı önizlemeyi kapat',
    'preview.failed': 'Canlı önizleme başlatılamadı. WebGL destekleyen bir tarayıcı gerekiyor.',
  },
} as const;

export type StringKey = keyof (typeof strings)['en'];

export function t(locale: Locale, key: StringKey): string {
  return (strings[locale] as Record<string, string>)[key] ?? strings[DEFAULT_LOCALE][key];
}
