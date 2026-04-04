import { useLanguage } from '../context/LanguageProvider';

export const useTranslation = () => {
  const { t, language, setLanguage, currency, formatPrice } = useLanguage();

  return { t, language, setLanguage, currency, formatPrice };
};
