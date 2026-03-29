import { create } from 'zustand';
import { I18nManager } from 'react-native';
import { translations, type Language, type TranslationKeys } from '../i18n/translations';

interface LanguageStore {
  language: Language;
  isRTL: boolean;
  t: (key: TranslationKeys) => string;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
}

export const useLanguageStore = create<LanguageStore>((set, get) => ({
  language: 'ar',
  isRTL: true,

  // Translate a key based on current language
  t: (key: TranslationKeys) => {
    const { language } = get();
    return translations[language][key];
  },

  setLanguage: (lang: Language) => {
    const isRTL = lang === 'ar';
    I18nManager.forceRTL(isRTL);
    set({ language: lang, isRTL });
  },

  toggleLanguage: () => {
    const { language, setLanguage } = get();
    setLanguage(language === 'ar' ? 'en' : 'ar');
  },
}));