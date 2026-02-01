import React, { createContext, useState, useContext, ReactNode } from 'react';

type Language = 'ar' | 'fr';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const defaultLanguageContext: LanguageContextType = {
  language: 'ar',
  setLanguage: () => {},
  t: (key: string) => key, // Placeholder translation function
};

const LanguageContext = createContext<LanguageContextType>(defaultLanguageContext);

// Simple placeholder translation data (will be expanded later)
const translations: Record<Language, Record<string, string>> = {
  ar: {
    'home': 'الرئيسية',
    'services': 'الخدمات',
    'products': 'المنتجات',
    'blog': 'المدونة',
    'projects': 'المشاريع',
    'contact': 'اتصل بنا',
    'quote': 'طلب عرض سعر',
    'switch_to_french': 'التبديل إلى الفرنسية',
    'switch_to_arabic': 'التبديل إلى العربية',
    'smart_home': 'المنزل الذكي',
    'solar_energy': 'الطاقة الشمسية',
    'security_cameras': 'كاميرات المراقبة',
    'bms': 'أنظمة إدارة البطاريات (BMS)',
    'electrical_services': 'الخدمات الكهربائية',
    'access_control': 'التحكم في الوصول',
    'footer_tagline': 'حلول الطاقة والأمن الذكية',
    'quick_links': 'روابط سريعة',
    'legal': 'قانوني',
    'privacy_policy': 'سياسة الخصوصية',
    'terms_of_service': 'شروط الخدمة',
    'contact_us': 'اتصل بنا',
    'address': 'العنوان',
    'phone': 'الهاتف',
    'email': 'البريد الإلكتروني',
    'all_rights_reserved': 'جميع الحقوق محفوظة',
  },
  fr: {
    'home': 'Accueil',
    'services': 'Services',
    'products': 'Produits',
    'blog': 'Blog',
    'projects': 'Projets',
    'contact': 'Contact',
    'quote': 'Demande de Devis',
    'switch_to_french': 'Passer au Français',
    'switch_to_arabic': 'Passer à l\'Arabe',
    'smart_home': 'Maison Intelligente',
    'solar_energy': 'Énergie Solaire',
    'security_cameras': 'Caméras de Sécurité',
    'bms': 'Systèmes de Gestion de Batterie (BMS)',
    'electrical_services': 'Services Électriques',
    'access_control': 'Contrôle d\'Accès',
    'footer_tagline': 'Solutions d\'Énergie et de Sécurité Intelligentes',
    'quick_links': 'Liens Rapides',
    'legal': 'Légal',
    'privacy_policy': 'Politique de Confidentialité',
    'terms_of_service': 'Conditions d\'Utilisation',
    'contact_us': 'Contactez-nous',
    'address': 'Adresse',
    'phone': 'Téléphone',
    'email': 'E-mail',
    'all_rights_reserved': 'Tous droits réservés',
  },
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('ar');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
