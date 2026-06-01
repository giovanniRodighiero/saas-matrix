import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./locales/en.json";

const resources = { en: { translation: en } };

const detectedLanguage = (navigator.language ?? "en").split("-")[0];
const supportedLanguages = ["en"];
const fallbackLanguage = supportedLanguages.includes(detectedLanguage) ? detectedLanguage : "en";

i18n.use(initReactI18next).init({
  resources,
  lng: fallbackLanguage,
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
