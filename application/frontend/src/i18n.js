import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import enUS from './locales/en-US.json';
import enGB from './locales/en-GB.json';
import enAU from './locales/en-AU.json';
import esMX from './locales/es-MX.json';
import esES from './locales/es-ES.json';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      'en-US': { translation: enUS },
      'en-GB': { translation: enGB },
      'en-AU': { translation: enAU },
      'es-MX': { translation: esMX },
      'es-ES': { translation: esES },
    },
    fallbackLng: 'en-US',
    interpolation: { escapeValue: false },
  });

export default i18n;
