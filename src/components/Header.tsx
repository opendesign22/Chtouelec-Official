import React, { useState, useEffect } from 'react';
import LanguageSwitcher from './LanguageSwitcher';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, 
  X, 
  ChevronDown, 
  Sun, 
  Camera, 
  Settings, 
  Zap, 
  Shield, 
  Wrench,
  Calculator,
  BookOpen,
  Phone,
  Home,
  Package,
  Users
} from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    { 
      name: 'الطاقة الشمسية', 
      path: '/services/solar', 
      icon: Sun,
      description: 'حلول متكاملة للطاقة الشمسية'
    },
    { 
      name: 'كاميرات المراقبة', 
      path: '/services/cameras', 
      icon: Camera,
      description: 'أنظمة مراقبة متطورة'
    },
    { 
      name: 'أنظمة التحكم الكامل', 
      path: '/services/bms', 
      icon: Settings,
      description: 'أنظمة BMS ذكية'
    },
    { 
      name: 'التركيبات الكهربائية', 
      path: '/services/electrical', 
      icon: Zap,
      description: 'تركيبات كهربائية احترافية'
    },
    { 
      name: 'التحكم في الولوج', 
      path: '/services/access', 
      icon: Shield,
      description: 'أنظمة أمان متطورة'
    },
    { 
      name: 'الصيانة والدعم', 
      path: '/after-sales', 
      icon: Wrench,
      description: 'خدمات صيانة شاملة'
    }
  ];

  const products = [
    { 
      name: 'جميع المنتجات', 
      path: '/products', 
      icon: Package,
      description: 'كتالوج شامل للمنتجات'
    },
    { 
      name: 'الألواح الشمسية', 
      path: '/products/solar-panels', 
      icon: Sun,
      description: 'ألواح شمسية عالية الكفاءة'
    },
    { 
      name: 'البطاريات', 
      path: '/products/batteries', 
      icon: Package,
      description: 'بطاريات متطورة للتخزين'
    }
  ];

  const isActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  const closeAllMenus = () => {
    setIsMenuOpen(false);
    setIsServicesOpen(false);
    setIsProductsOpen(false);
  };

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100' 
          : 'bg-gradient-to-r from-solar-blue to-blue-600'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* الشعار */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-3 space-x-reverse"
          >
            <Link to="/" className="flex items-center space-x-3 space-x-reverse group">
              <div className="relative">
                <img 
                  src="/chtouelec_logo.png" 
                  alt="Chtouelec" 
                  className="h-14 w-auto transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-solar-yellow/20 to-orange-400/20 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

            </Link>
          </motion.div>

          {/* القائمة الرئيسية - سطح المكتب */}
          <nav className="hidden lg:flex items-center space-x-8 space-x-reverse">
            {/* الرئيسية */}
            <Link 
              to="/" 
              className={`flex items-center space-x-2 space-x-reverse px-4 py-2 rounded-lg font-medium transition-all duration-300 group ${
                isActive('/') 
                  ? (isScrolled ? 'bg-solar-blue text-white' : 'bg-white/20 text-white') 
                  : (isScrolled ? 'text-gray-700 hover:text-solar-blue hover:bg-blue-50' : 'text-white hover:bg-white/10')
              }`}
              onClick={closeAllMenus}
            >
              <Home className="h-4 w-4" />
              <span>الرئيسية</span>
            </Link>

            {/* الخدمات */}
            <div className="relative group">
              <button
                className={`flex items-center space-x-2 space-x-reverse px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                  isActive('/services') 
                    ? (isScrolled ? 'bg-solar-blue text-white' : 'bg-white/20 text-white') 
                    : (isScrolled ? 'text-gray-700 hover:text-solar-blue hover:bg-blue-50' : 'text-white hover:bg-white/10')
                }`}
                onMouseEnter={() => setIsServicesOpen(true)}
                onMouseLeave={() => setIsServicesOpen(false)}
              >
                <Settings className="h-4 w-4" />
                <span>الخدمات</span>
                <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* قائمة فرعية للخدمات */}
              <AnimatePresence>
                {isServicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full right-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden"
                    onMouseEnter={() => setIsServicesOpen(true)}
                    onMouseLeave={() => setIsServicesOpen(false)}
                  >
                    <div className="p-2">
                      {services.map((service) => (
                        <Link
                          key={service.path}
                          to={service.path}
                          className="flex items-center space-x-3 space-x-reverse p-3 rounded-lg hover:bg-blue-50 transition-all duration-300 group"
                          onClick={closeAllMenus}
                        >
                          <div className="bg-gradient-to-br from-solar-blue to-blue-600 rounded-lg p-2 group-hover:scale-110 transition-transform duration-300">
                            <service.icon className="h-5 w-5 text-white" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900 group-hover:text-solar-blue transition-colors">
                              {service.name}
                            </h4>
                            <p className="text-sm text-gray-600">{service.description}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                    <div className="bg-gradient-to-r from-solar-blue to-blue-600 p-4">
                      <Link 
                        to="/services" 
                        className="text-white font-medium hover:text-solar-yellow transition-colors flex items-center"
                        onClick={closeAllMenus}
                      >
                        عرض جميع الخدمات
                        <ChevronDown className="h-4 w-4 mr-1 rotate-[-90deg]" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* المنتجات */}
            <div className="relative group">
              <button
                className={`flex items-center space-x-2 space-x-reverse px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                  isActive('/products') 
                    ? (isScrolled ? 'bg-solar-blue text-white' : 'bg-white/20 text-white') 
                    : (isScrolled ? 'text-gray-700 hover:text-solar-blue hover:bg-blue-50' : 'text-white hover:bg-white/10')
                }`}
                onMouseEnter={() => setIsProductsOpen(true)}
                onMouseLeave={() => setIsProductsOpen(false)}
              >
                <Package className="h-4 w-4" />
                <span>المنتجات</span>
                <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${isProductsOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* قائمة فرعية للمنتجات */}
              <AnimatePresence>
                {isProductsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full right-0 mt-2 w-72 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden"
                    onMouseEnter={() => setIsProductsOpen(true)}
                    onMouseLeave={() => setIsProductsOpen(false)}
                  >
                    <div className="p-2">
                      {products.map((product) => (
                        <Link
                          key={product.path}
                          to={product.path}
                          className="flex items-center space-x-3 space-x-reverse p-3 rounded-lg hover:bg-blue-50 transition-all duration-300 group"
                          onClick={closeAllMenus}
                        >
                          <div className="bg-gradient-to-br from-solar-yellow to-orange-500 rounded-lg p-2 group-hover:scale-110 transition-transform duration-300">
                            <product.icon className="h-5 w-5 text-white" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900 group-hover:text-solar-blue transition-colors">
                              {product.name}
                            </h4>
                            <p className="text-sm text-gray-600">{product.description}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* باقي الروابط */}
            <Link 
              to="/quote" 
              className={`flex items-center space-x-2 space-x-reverse px-4 py-2 rounded-lg font-medium transition-all duration-300 group ${
                isActive('/quote') 
                  ? (isScrolled ? 'bg-solar-blue text-white' : 'bg-white/20 text-white') 
                  : (isScrolled ? 'text-gray-700 hover:text-solar-blue hover:bg-blue-50' : 'text-white hover:bg-white/10')
              }`}
              onClick={closeAllMenus}
            >
              <Calculator className="h-4 w-4" />
              <span>عروض الأسعار</span>
            </Link>

            <Link 
              to="/blog" 
              className={`flex items-center space-x-2 space-x-reverse px-4 py-2 rounded-lg font-medium transition-all duration-300 group ${
                isActive('/blog') 
                  ? (isScrolled ? 'bg-solar-blue text-white' : 'bg-white/20 text-white') 
                  : (isScrolled ? 'text-gray-700 hover:text-solar-blue hover:bg-blue-50' : 'text-white hover:bg-white/10')
              }`}
              onClick={closeAllMenus}
            >
              <BookOpen className="h-4 w-4" />
              <span>المدونة</span>
            </Link>

            <Link 
              to="/about" 
              className={`flex items-center space-x-2 space-x-reverse px-4 py-2 rounded-lg font-medium transition-all duration-300 group ${
                isActive('/about') 
                  ? (isScrolled ? 'bg-solar-blue text-white' : 'bg-white/20 text-white') 
                  : (isScrolled ? 'text-gray-700 hover:text-solar-blue hover:bg-blue-50' : 'text-white hover:bg-white/10')
              }`}
              onClick={closeAllMenus}
            >
              <Users className="h-4 w-4" />
              <span>من نحن</span>
            </Link>

            <Link 
              to="/contact" 
              className={`flex items-center space-x-2 space-x-reverse px-4 py-2 rounded-lg font-medium transition-all duration-300 group ${
                isActive('/contact') 
                  ? (isScrolled ? 'bg-solar-blue text-white' : 'bg-white/20 text-white') 
                  : (isScrolled ? 'text-gray-700 hover:text-solar-blue hover:bg-blue-50' : 'text-white hover:bg-white/10')
              }`}
              onClick={closeAllMenus}
            >
              <Phone className="h-4 w-4" />
              <span>اتصل بنا</span>
            </Link>
          </nav>

          {/* أزرار الإجراءات */}
          <div className="hidden lg:flex items-center space-x-4 space-x-reverse">
            <LanguageSwitcher />
            <Link 
              to="/quote" 
              className="bg-gradient-to-r from-solar-yellow to-yellow-400 text-solar-blue font-bold px-6 py-3 rounded-full hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center group"
            >
              <Calculator className="h-4 w-4 ml-2" />
              عرض سعر مجاني
            </Link>
          </div>

          {/* زر القائمة للهاتف */}
          <button
            className={`lg:hidden p-2 rounded-lg transition-all duration-300 ${
              isScrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/10'
            }`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* القائمة المحمولة */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
            >
              <div className="py-4 space-y-2">
                <Link 
                  to="/" 
                  className={`flex items-center space-x-3 space-x-reverse px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                    isActive('/') ? 'bg-solar-blue text-white' : 'text-gray-700 hover:bg-blue-50'
                  }`}
                  onClick={closeAllMenus}
                >
                  <Home className="h-5 w-5" />
                  <span>الرئيسية</span>
                </Link>

                <div className="space-y-1">
                  <div className="px-4 py-2 text-sm font-semibold text-gray-500 uppercase tracking-wider">
                    الخدمات
                  </div>
                  {services.map((service) => (
                    <Link
                      key={service.path}
                      to={service.path}
                      className="flex items-center space-x-3 space-x-reverse px-6 py-2 text-gray-600 hover:text-solar-blue hover:bg-blue-50 transition-all duration-300"
                      onClick={closeAllMenus}
                    >
                      <service.icon className="h-4 w-4" />
                      <span>{service.name}</span>
                    </Link>
                  ))}
                </div>

                <div className="space-y-1">
                  <div className="px-4 py-2 text-sm font-semibold text-gray-500 uppercase tracking-wider">
                    المنتجات
                  </div>
                  {products.map((product) => (
                    <Link
                      key={product.path}
                      to={product.path}
                      className="flex items-center space-x-3 space-x-reverse px-6 py-2 text-gray-600 hover:text-solar-blue hover:bg-blue-50 transition-all duration-300"
                      onClick={closeAllMenus}
                    >
                      <product.icon className="h-4 w-4" />
                      <span>{product.name}</span>
                    </Link>
                  ))}
                </div>

                <Link 
                  to="/quote" 
                  className={`flex items-center space-x-3 space-x-reverse px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                    isActive('/quote') ? 'bg-solar-blue text-white' : 'text-gray-700 hover:bg-blue-50'
                  }`}
                  onClick={closeAllMenus}
                >
                  <Calculator className="h-5 w-5" />
                  <span>عروض الأسعار</span>
                </Link>

                <Link 
                  to="/blog" 
                  className={`flex items-center space-x-3 space-x-reverse px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                    isActive('/blog') ? 'bg-solar-blue text-white' : 'text-gray-700 hover:bg-blue-50'
                  }`}
                  onClick={closeAllMenus}
                >
                  <BookOpen className="h-5 w-5" />
                  <span>المدونة</span>
                </Link>

                <Link 
                  to="/about" 
                  className={`flex items-center space-x-3 space-x-reverse px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                    isActive('/about') ? 'bg-solar-blue text-white' : 'text-gray-700 hover:bg-blue-50'
                  }`}
                  onClick={closeAllMenus}
                >
                  <Users className="h-5 w-5" />
                  <span>من نحن</span>
                </Link>

                <Link 
                  to="/contact" 
                  className={`flex items-center space-x-3 space-x-reverse px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                    isActive('/contact') ? 'bg-solar-blue text-white' : 'text-gray-700 hover:bg-blue-50'
                  }`}
                  onClick={closeAllMenus}
                >
                  <Phone className="h-5 w-5" />
                  <span>اتصل بنا</span>
                </Link>

                {/* Language Switcher for mobile */}
                <div className="px-4 py-2">
                  <LanguageSwitcher />
                </div>

                <div className="px-4 pt-4 border-t border-gray-100">
                  <Link 
                    to="/quote" 
                    className="w-full bg-gradient-to-r from-solar-yellow to-yellow-400 text-solar-blue font-bold px-6 py-3 rounded-full hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300 flex items-center justify-center"
                    onClick={closeAllMenus}
                  >
                    <Calculator className="h-4 w-4 ml-2" />
                    عرض سعر مجاني
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Header;

