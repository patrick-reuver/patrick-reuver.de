import { ui, defaultLang, showDefaultLang, routes } from './ui';

export function getLangFromUrl(url: URL) {
  const [, lang] = url.pathname.split('/');
  if (lang in ui) return lang as keyof typeof ui;
  return defaultLang;
}

export function useTranslations(lang: keyof typeof ui) {
  return function t(key: keyof typeof ui[typeof defaultLang]) {
    return ui[lang][key] || ui[defaultLang][key];
  };
}

export function useTranslatedPath(lang: keyof typeof ui) {
  return function translatePath(path: string, l: string = lang) {
    const pathName = path.replaceAll('/', '');
    const langRoutes = routes[l as keyof typeof routes];
    const hasTranslation = defaultLang !== l && langRoutes !== undefined && langRoutes[pathName as keyof typeof langRoutes] !== undefined;
    const translatedPath = hasTranslation ? '/' + langRoutes[pathName as keyof typeof langRoutes] : path;
    return !showDefaultLang && l === defaultLang ? translatedPath : `/${l}${translatedPath}`;
  };
}

export function getRouteFromUrl(url: URL): string | undefined {
  const pathname = new URL(url).pathname;
  const parts = pathname?.split('/');
  const path = parts.pop() || parts.pop();
  if (path === undefined) return undefined;
  
  const currentLang = getLangFromUrl(url);
  if (defaultLang === currentLang) {
    const allRoutes = Object.values(routes);
    if (allRoutes.length > 0) {
      const route = allRoutes[0] as Record<string, string>;
      return route[path] !== undefined ? route[path] : undefined;
    }
    return undefined;
  }
  
  const langRoutes = routes[currentLang as keyof typeof routes];
  if (!langRoutes) return undefined;
  
  const getKeyByValue = (obj: Record<string, string>, value: string): string | undefined => {
    return Object.keys(obj).find((key) => obj[key] === value);
  };
  
  const reversedKey = getKeyByValue(langRoutes, path);
  return reversedKey;
}
