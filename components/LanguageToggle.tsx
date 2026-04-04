'use client';

import React from 'react';
import { useTranslation } from '../hooks/useTranslation';

export const LanguageToggle: React.FC = () => {
  const { language, setLanguage } = useTranslation();

  const toggleLanguage = () => {
    setLanguage(language === 'id' ? 'en' : 'id');
  };

  return (
    <button
      onClick={toggleLanguage}
      className="relative inline-flex h-8 w-16 items-center rounded-full bg-gray-200 dark:bg-gray-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 dark:focus:ring-offset-gray-900"
      role="switch"
      aria-checked={language === 'en'}
      aria-label="Toggle language"
    >
      <span className="sr-only">Toggle language</span>

      {/* Sliding indicator with primary background */}
      <span
        className={`inline-block h-6 w-6 transform rounded-full transition-all duration-200 ${
          language === 'en'
            ? 'translate-x-9 bg-primary shadow-lg shadow-primary/20'
            : 'translate-x-1 bg-primary shadow-lg shadow-primary/20'
        }`}
      />

      {/* Language labels */}
      <div className="absolute inset-0 flex items-center justify-between px-2 pointer-events-none">
        <span
          className={`text-xs font-bold transition-colors duration-200 z-10 ${
            language === 'id' ? 'text-black' : 'text-gray-500 dark:text-gray-400'
          }`}
        >
          ID
        </span>
        <span
          className={`text-xs font-bold transition-colors duration-200 z-10 ${
            language === 'en' ? 'text-black' : 'text-gray-500 dark:text-gray-400'
          }`}
        >
          EN
        </span>
      </div>
    </button>
  );
};
