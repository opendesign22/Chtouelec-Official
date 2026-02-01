import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Globe } from 'lucide-react';

const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  const isArabic = language === 'ar';

  const toggleLanguage = () => {
    setLanguage(isArabic ? 'fr' : 'ar');
  };

  return (
    <button
      onClick={toggleLanguage}
      className="flex items-center justify-center p-2 rounded-full text-white bg-solar-blue hover:bg-blue-700 transition-colors duration-200 shadow-lg"
      aria-label={isArabic ? 'Switch to French' : 'التبديل إلى العربية'}
      title={isArabic ? 'Switch to French' : 'التبديل إلى العربية'}
    >
      <Globe className="h-5 w-5" />
      <span className="text-sm font-medium ml-2">{isArabic ? 'FR' : 'AR'}</span>
    </button>
  );
};

export default LanguageSwitcher;
