import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChefHat, Globe, X, Menu } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Language } from '../../types';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { path: '/', label: t('home') },
    { path: '/menu', label: t('menu') },
    { path: '/about', label: t('about') },
    { path: '/contact', label: t('contact') },
  ];

  const languages: { code: Language; name: string }[] = [
    { code: 'en', name: 'EN' },
    { code: 'fr', name: 'FR' },
    { code: 'pt', name: 'PT' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${
      isScrolled 
        ? 'bg-white/90 dark:bg-gray-900/60 backdrop-blur-sm shadow-md text-gray-900 dark:text-white' 
        : 'bg-transparent text-amber-700'
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <motion.div 
              className={`p-2 rounded-full transition-colors ${
                isScrolled 
                  ? 'bg-amber-600 group-hover:bg-amber-700 text-white' 
                  : 'bg-amber-50 group-hover:bg-amber-100 text-amber-700'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ChefHat className="h-6 w-6" />
            </motion.div>
            <span className={`text-2xl font-playfair font-bold tracking-tight ${
              isScrolled ? 'text-gray-900 dark:text-amber-400' : 'text-amber-400'
            }`}>
              Élégance
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <div key={item.path} className="relative group">
                <Link
                  to={item.path}
                  className={`px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                    location.pathname === item.path
                      ? 'text-amber-600 dark:text-amber-400 font-semibold'
                      : 'text-amber-400 dark:text-amber-400 hover:text-amber-600 dark:hover:text-amber-400'
                  }`}
                >
                  {item.label}
                </Link>
                <motion.div 
                  className={`h-0.5 bg-amber-600 absolute bottom-0 left-0 ${
                    location.pathname === item.path ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                  initial={{ width: 0 }}
                  animate={{ 
                    width: location.pathname === item.path ? '100%' : '0%' 
                  }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            ))}
          </div>

          <div className="flex items-center space-x-6">
            {/* Language Switcher */}
            <div className="hidden md:block relative group">
              <div className="relative">
                <button 
                  className={`flex items-center space-x-2 px-3 py-2 rounded-full transition-colors ${
                    isScrolled 
                      ? 'hover:bg-gray-100 dark:hover:bg-gray-400 text-gray-700 dark:text-gray-300' 
                      : 'hover:bg-white/20 text-amber-400'
                  }`}
                  onClick={() => document.getElementById('language-dropdown')?.classList.toggle('hidden')}
                >
                  <Globe className="h-4 w-4" />
                  <span className="text-sm font-medium">
                    {languages.find(lang => lang.code === language)?.name || language.toUpperCase()}
                  </span>
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {/* Menu déroulant des langues */}
                <div 
                  id="language-dropdown" 
                  className="hidden absolute right-0 mt-2 w-32 bg-white rounded-md shadow-lg py-1 z-50"
                  onMouseLeave={() => document.getElementById('language-dropdown')?.classList.add('hidden')}
                >
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      className={`block w-full text-left px-4 py-2 text-sm ${
                        language === lang.code 
                          ? 'bg-amber-100 text-amber-800' 
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                      onClick={() => {
                        setLanguage(lang.code as Language);
                        document.getElementById('language-dropdown')?.classList.add('hidden');
                      }}
                    >
                      {lang.name}
                    </button>
                  ))}
                </div>
              </div>
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-amber-600 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            </div>

            {/* Reservation Button */}
            <Link to="/reservation">
              <motion.button 
                className="hidden md:block px-6 py-2 bg-amber-700 text-white text-sm font-medium rounded-full hover:bg-amber-800 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {t('reservation')}
              </motion.button>
            </Link>

            {/* Mobile menu button */}
            <button 
              className="md:hidden p-2 text-gray-700 hover:text-amber-600 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            className="md:hidden bg-white shadow-lg"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-6 py-4 space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`block px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                    location.pathname === item.path
                      ? 'bg-amber-50 text-amber-700'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-2 mt-2 border-t border-gray-100" onClick={(e) => e.stopPropagation()}>
                <div className="px-3 py-2">
                  <div className="relative">
                    <button 
                      className="w-full flex items-center justify-between px-4 py-2 bg-white border border-gray-200 rounded-md text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-amber-500"
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsLanguageDropdownOpen(!isLanguageDropdownOpen);
                      }}
                    >
                      <span className="flex items-center">
                        <Globe className="h-4 w-4 mr-2 text-amber-600" />
                        <span className="text-sm font-medium">
                          {languages.find(lang => lang.code === language)?.name || language.toUpperCase()}
                        </span>
                      </span>
                      <svg className="w-4 h-4 ml-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    
                    {/* Menu déroulant des langues (mobile) */}
                    <div 
                      id="mobile-language-dropdown" 
                      className={`${isLanguageDropdownOpen ? 'block' : 'hidden'} absolute left-0 right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-50`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      {languages.map((lang) => (
                        <button
                          key={`mobile-${lang.code}`}
                          className={`block w-full text-left px-4 py-2 text-sm ${
                            language === lang.code 
                              ? 'bg-amber-100 text-amber-800' 
                              : 'text-gray-700 hover:bg-gray-50'
                          }`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setLanguage(lang.code as Language);
                            setIsLanguageDropdownOpen(false);
                            // On ne ferme pas le menu mobile ici pour une meilleure expérience utilisateur
                          }}
                        >
                          {lang.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <Link to="/reservation" className="w-full block" onClick={() => setIsMobileMenuOpen(false)}>
                  <button className="w-full mt-2 px-4 py-2 bg-amber-700 text-white text-sm font-medium rounded-lg hover:bg-amber-800 transition-colors">
                    {t('reservation')}
                  </button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;