import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Link as LinkIcon, Shield, Settings } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Footer: React.FC = () => {
  const { language, t } = useLanguage();
  const isArabic = language === 'ar';

  const quickLinks = [
    { name: t('home'), path: '/' },
    { name: t('services'), path: '/services' },
    { name: t('blog'), path: '/blog' },
    { name: t('contact'), path: '/contact' },
  ];

  const serviceLinks = [
    { name: t('solar_energy'), path: '/services/solar' },
    { name: t('security_cameras'), path: '/services/cameras' },
    { name: t('bms'), path: '/services/bms' },
    { name: t('electrical_services'), path: '/services/electrical' },
    { name: t('access_control'), path: '/services/access' },
  ];

  const legalLinks = [
    { name: t('privacy_policy'), path: '/privacy' },
    { name: t('terms_of_service'), path: '/terms' },
  ];

  const contactInfo = {
    address: 'شارع محمد الخامس، رقم 123، أكادير، المغرب', // Placeholder
    phone: '+212 5 28 84 00 00', // Placeholder
    email: 'contact@chtouelec.ma', // Placeholder
  };

  return (
    <footer className="bg-gray-900 text-white mt-16 pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className={`grid grid-cols-1 md:grid-cols-4 gap-10 border-b border-gray-700 pb-10 ${isArabic ? 'text-right' : 'text-left'}`}>
          
          {/* Column 1: Logo and Tagline */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center">
              <img 
                src="/chtouelec_logo.png" 
                alt="Chtouelec Logo" 
                className="h-12 w-auto"
                style={{ filter: 'brightness(0) invert(1)' }} // Invert logo color for dark background
              />
            </Link>
            <p className="text-gray-400 text-sm">{t('footer_tagline')}</p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h5 className="text-lg font-semibold mb-4 text-solar-yellow">{t('quick_links')}</h5>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path} 
                    className="text-gray-400 hover:text-solar-blue transition-colors duration-200 flex items-center"
                  >
                    <LinkIcon className={`h-4 w-4 ${isArabic ? 'ml-2' : 'mr-2'}`} />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h5 className="text-lg font-semibold mb-4 text-solar-yellow">{t('services')}</h5>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path} 
                    className="text-gray-400 hover:text-solar-blue transition-colors duration-200 flex items-center"
                  >
                    <Settings className={`h-4 w-4 ${isArabic ? 'ml-2' : 'mr-2'}`} />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info & Legal */}
          <div className="space-y-6">
            <div className="space-y-3">
              <h5 className="text-lg font-semibold mb-4 text-solar-yellow">{t('contact_us')}</h5>
              <div className="flex items-start">
                <MapPin className={`h-5 w-5 text-solar-blue flex-shrink-0 ${isArabic ? 'ml-3 mt-1' : 'mr-3 mt-1'}`} />
                <p className="text-gray-400 text-sm">{contactInfo.address}</p>
              </div>
              <div className="flex items-center">
                <Phone className={`h-5 w-5 text-solar-blue flex-shrink-0 ${isArabic ? 'ml-3' : 'mr-3'}`} />
                <p className="text-gray-400 text-sm">{contactInfo.phone}</p>
              </div>
              <div className="flex items-center">
                <Mail className={`h-5 w-5 text-solar-blue flex-shrink-0 ${isArabic ? 'ml-3' : 'mr-3'}`} />
                <p className="text-gray-400 text-sm">{contactInfo.email}</p>
              </div>
            </div>

            <div className="space-y-3">
              <h5 className="text-lg font-semibold mb-4 text-solar-yellow">{t('legal')}</h5>
              <ul className="space-y-2">
                {legalLinks.map((link) => (
                  <li key={link.path}>
                    <Link 
                      to={link.path} 
                      className="text-gray-400 hover:text-solar-blue transition-colors duration-200 flex items-center"
                    >
                      <Shield className={`h-4 w-4 ${isArabic ? 'ml-2' : 'mr-2'}`} />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="pt-6 text-center text-gray-500 text-sm">
          <p>
            &copy; 2024 Chtouelec. {t('all_rights_reserved')}.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
