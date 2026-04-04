'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'id' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  currency: string;
  formatPrice: (price: number) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, any> = {
  id: {},
  en: {},
};

const currencyConfig: Record<Language, { symbol: string; rate: number }> = {
  id: { symbol: 'Rp', rate: 16000 }, // USD to IDR rate
  en: { symbol: '$', rate: 1 }, // USD
};

const loadTranslations = async (lang: Language) => {
  try {
    const module = await import(`../locales/${lang}.json`);
    return module.default;
  } catch (error) {
    console.error(`Failed to load translations for ${lang}:`, error);
    return {};
  }
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('id');
  const [translationsLoaded, setTranslationsLoaded] = useState(false);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: string): string => {
    const keys = key.split('.');
    let value = translations[language];

    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        return key;
      }
    }

    return typeof value === 'string' ? value : key;
  };

  const currency = currencyConfig[language].symbol;

  const formatPrice = (price: number): string => {
    const config = currencyConfig[language];
    const convertedPrice = price * config.rate;

    if (language === 'id') {
      // Indonesian format: Rp 50.000
      return `${config.symbol} ${convertedPrice.toLocaleString('id-ID')}`;
    } else {
      // English format: $35.00
      return `${config.symbol}${convertedPrice.toFixed(2)}`;
    }
  };

  useEffect(() => {
    const initializeLanguage = async () => {
      // Check localStorage first
      const savedLanguage = localStorage.getItem('language') as Language;

      if (savedLanguage && (savedLanguage === 'id' || savedLanguage === 'en')) {
        setLanguageState(savedLanguage);
      } else {
        // Detect browser language - default to Indonesian unless explicitly English
        const browserLanguage = navigator.language.toLowerCase();
        if (browserLanguage.startsWith('en')) {
          setLanguageState('en');
        } else {
          setLanguageState('id'); // Default to Indonesian
        }
      }
    };

    initializeLanguage();
  }, []);

  useEffect(() => {
    const loadAllTranslations = async () => {
      const [idTranslations, enTranslations] = await Promise.all([
        loadTranslations('id'),
        loadTranslations('en'),
      ]);

      translations.id = idTranslations;
      translations.en = enTranslations;
      setTranslationsLoaded(true);
    };

    loadAllTranslations();
  }, []);

  if (!translationsLoaded) {
    return null;
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, currency, formatPrice }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
