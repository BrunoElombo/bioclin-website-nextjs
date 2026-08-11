import { defaultLocale, isLocale } from "@/i18n/config";

const dictionaries = {
  fr: () => import("./fr").then((m) => m.default),
  en: () => import("./en").then((m) => m.default),
};

export async function getDictionary(locale) {
  const key = isLocale(locale) ? locale : defaultLocale;
  return dictionaries[key]();
}
