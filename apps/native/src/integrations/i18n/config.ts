/* eslint-disable import/no-named-as-default-member */
import AsyncStorage from "@react-native-async-storage/async-storage";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import {
  DEFAULT_LANGUAGE,
  type Language,
  STORAGE_KEYS,
  SUPORTED_LANGUAGES,
} from "@/lib/contansts";
import en from "./locales/en.json";
import es from "./locales/es.json";

const resources = {
  en: { translation: en },
  es: { translation: es },
} as const;

i18n.use(initReactI18next).init({
  resources,
  lng: DEFAULT_LANGUAGE.value, // Idioma del dispositivo
  fallbackLng: DEFAULT_LANGUAGE.value,
  interpolation: {
    escapeValue: false, // React ya protege contra XSS
  },
  supportedLngs: SUPORTED_LANGUAGES,
  compatibilityJSON: "v4", // Importante para compatibilidad con Android/iOS
});

export async function changeLocalLanguage(language: Language) {
  i18n.changeLanguage(language);
  await AsyncStorage.setItem(STORAGE_KEYS.LANGUAGE, language);
}

export default i18n;
