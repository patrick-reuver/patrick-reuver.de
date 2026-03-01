export const languages = {
  en: 'English',
  de: 'Deutsch',
};

export const defaultLang = 'de';

export const showDefaultLang = true;

export const ui = {
  en: {
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.blog': 'Blog',
    'nav.projects': 'Projects',
    'nav.cv': 'CV',
    'nav.impressum': 'Imprint',
    'nav.datenschutz': 'Privacy',
    'footer.impressum': 'Imprint',
    'footer.datenschutz': 'Privacy Policy',
  },
  de: {
    'nav.home': 'Startseite',
    'nav.about': 'Über mich',
    'nav.blog': 'Blog',
    'nav.projects': 'Projekte',
    'nav.cv': 'Lebenslauf',
    'nav.impressum': 'Impressum',
    'nav.datenschutz': 'Datenschutz',
    'footer.impressum': 'Impressum',
    'footer.datenschutz': 'Datenschutzerklärung',
  },
} as const;

export const routes = {
  de: {
    'about': 'ueber-mich',
    'cv': 'lebenslauf',
  },
};
