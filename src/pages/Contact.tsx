import React, { useState, useEffect } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Map, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { supabaseService } from '../services/supabaseService';
import { motion, Variants } from 'framer-motion';
import TornPaper from '../components/UI/TornPaper';
import CursiveText from '../components/UI/CursiveText';

// Animation variants
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.6, 
      ease: [0.6, -0.05, 0.01, 0.99],
      type: "tween" as const
    }
  }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
      type: "tween" as const,
      ease: [0.6, -0.05, 0.01, 0.99]
    }
  }
};

// Type pour les informations de contact
interface ContactInfo {
  icon: React.ReactNode;
  title: string;
  content: React.ReactNode;
  delay?: number;
}

const Contact: React.FC = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    return () => setIsMounted(false);
  }, []);

  // Données des informations de contact
  const contactInfo: ContactInfo[] = [
    {
      icon: <MapPin className="h-6 w-6 text-amber-500" />,
      title: t('address'),
      content: t('restaurantAddress'),
      delay: 0.1
    },
    {
      icon: <Phone className="h-6 w-6 text-amber-500" />,
      title: t('phone'),
      content: t('restaurantPhone'),
      delay: 0.2
    },
    {
      icon: <Mail className="h-6 w-6 text-amber-500" />,
      title: t('email'),
      content: 'info@bellavista.com',
      delay: 0.3
    },
    {
      icon: <Clock className="h-6 w-6 text-amber-500" />,
      title: t('openingHours'),
      content: (
        <>
          <span className="block">{t('weekdays')}: 11:00 - 22:00</span>
          <span className="block">{t('friday')}: 11:00 - 23:00</span>
          <span className="block">{t('saturday')}: 12:00 - 23:00</span>
          <span className="block">{t('sunday')}: 12:00 - 21:00</span>
        </>
      ),
      delay: 0.4
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      await supabaseService.createContactMessage(formData);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Error submitting contact form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isMounted) {
    return null;
  }

  return (
    <div className="min-h-screen bg-amber-50 pt-24 pb-16">
      {/* Hero Section */}
      <div className="relative bg-amber-900 py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div 
            className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-20"
            style={{
              backgroundBlendMode: 'overlay',
              backgroundColor: 'rgba(0, 0, 0, 0.7)'
            }}
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center"
          >
            <motion.div variants={fadeInUp}>
              <CursiveText className="text-3xl text-amber-300">
                {t('contactUs')}
              </CursiveText>
            </motion.div>
            <motion.h1 
              className="text-4xl md:text-6xl font-playfair font-bold text-white mt-4 mb-6"
              variants={fadeInUp}
            >
              {t('contactTitle')}
            </motion.h1>
            <motion.div 
              className="w-24 h-1 bg-amber-400 mx-auto mb-8"
              variants={fadeInUp}
            />
            <motion.p 
              className="text-xl text-amber-100 max-w-3xl mx-auto"
              variants={fadeInUp}
            >
              {t('contactSubtitle')}
            </motion.p>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-10">
        <TornPaper className="bg-amber-50/90 backdrop-blur-sm p-6 sm:p-8 md:p-10 lg:p-12">
          <motion.div 
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px 0px" }}
            variants={staggerContainer}
          >
            {/* Contact Form */}
            <motion.div 
              className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-8 transform transition-all duration-500 hover:shadow-2xl"
              variants={fadeInUp}
            >
              <motion.h2 
                className="text-3xl font-playfair font-bold text-amber-900 mb-8 relative pb-4"
                variants={fadeInUp}
              >
                {t('sendUsAMessage')}
                <span className="absolute bottom-0 left-0 w-16 h-1 bg-amber-400 rounded-full"></span>
              </motion.h2>
              
              {submitStatus === 'success' && (
                <motion.div 
                  className="mb-6 p-4 bg-green-100 border border-green-200 text-green-700 rounded-lg"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {t('messageSent')}
                </motion.div>
              )}

              {submitStatus === 'error' && (
                <motion.div 
                  className="mb-6 p-4 bg-red-100 border border-red-200 text-red-700 rounded-lg"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {t('error')}
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <motion.div variants={fadeInUp}>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('name')}
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 pl-12 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all bg-white/50 backdrop-blur-sm"
                      placeholder={t('yourName')}
                    />
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-amber-600">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                </motion.div>

                <motion.div variants={fadeInUp}>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('email')}
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 pl-12 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all bg-white/50 backdrop-blur-sm"
                      placeholder={t('yourEmail')}
                    />
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-amber-600">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                      </svg>
                    </div>
                  </div>
                </motion.div>

                <motion.div variants={fadeInUp}>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('message')}
                  </label>
                  <div className="relative">
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 pl-12 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all resize-none bg-white/50 backdrop-blur-sm"
                      placeholder={t('yourMessage')}
                    />
                    <div className="absolute left-4 top-4 text-amber-600">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                      </svg>
                    </div>
                  </div>
                </motion.div>

                <motion.div variants={fadeInUp} className="w-full">
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 disabled:opacity-70 text-white font-semibold py-3 px-6 rounded-lg transition-all flex items-center justify-center space-x-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        {t('sending')}...
                      </>
                    ) : (
                      <>
                        {t('sendMessage')}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </motion.button>
                </motion.div>
              </form>
            </motion.div>

            {/* Contact Information */}
            <motion.div 
              className="space-y-8 h-full flex flex-col"
              variants={fadeInUp}
            >
              {/* Contact Details */}
              <motion.div 
                className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 sm:p-8 transform transition-all duration-500 hover:shadow-2xl h-full flex-1"
                whileHover={{ y: -5 }}
              >
                <motion.h2 
                  className="text-3xl font-playfair font-bold text-amber-900 mb-8 relative pb-4"
                  variants={fadeInUp}
                >
                  {t('contactInfo')}
                  <span className="absolute bottom-0 left-0 w-16 h-1 bg-amber-400 rounded-full"></span>
                </motion.h2>
                
                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <motion.div 
                      key={index}
                      className="flex items-start space-x-4 p-4 rounded-xl hover:bg-amber-50/50 transition-colors"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: info.delay || 0 }}
                    >
                      <div className="flex-shrink-0 p-3 bg-amber-100 rounded-full text-amber-600">
                        {info.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 text-lg">{info.title}</h3>
                        <div className="text-gray-600 mt-1">
                          {info.content}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Google Maps */}
              <motion.div 
                className="rounded-2xl shadow-xl overflow-hidden transform transition-all duration-500 hover:shadow-2xl flex-1"
                whileHover={{ y: -5 }}
              >
                <div className="h-72 sm:h-80 w-full bg-gray-200 relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-900/20 to-transparent z-10 pointer-events-none"></div>
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.1234567890123!2d-74.0059413!3d40.7127753!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQyJzQ2LjAiTiA3NMKwMDAnMjEuNCJX!5e0!3m2!1sen!2sus!4v1234567890123"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Restaurant Location"
                    className="filter grayscale-[30%] hover:grayscale-0 transition-all duration-700"
                  />
                  <div className="absolute bottom-4 right-4">
                    <a 
                      href="https://www.google.com/maps?q=Bella+Vista+Restaurant" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-4 py-2 bg-white rounded-lg shadow-md text-amber-700 hover:bg-amber-50 transition-colors"
                    >
                      <Map className="h-4 w-4 mr-2" />
                      <span className="text-sm font-medium">{t('viewLargerMap')}</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </TornPaper>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-amber-300/30 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
      </div>
    </div>
  );
};

export default Contact;