import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import { asyncLanguageDetector } from "./languageStorage";
import de from "./locales/de.json";
import en from "./locales/en.json";
import fr from "./locales/fr.json";
import it from "./locales/it.json";
import ru from "./locales/ru.json";

i18n.use(asyncLanguageDetector).use(initReactI18next).init({
  compatibilityJSON: "v4",
  fallbackLng: "en",
  resources: {
    en: { translation: en },
    ru: { translation: ru },
    it: { translation: it },
    fr: { translation: fr },
    de: { translation: de },
  },
  interpolation: {
    escapeValue: false,
  },
  react: {
    useSuspense: false,
  },
});

export { setAppLanguage } from "./setAppLanguage";
export default i18n;