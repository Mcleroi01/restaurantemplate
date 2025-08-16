import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Users, Mail, Phone, Check, AlertCircle, User, MapPin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { supabaseService } from '../services/supabaseService';
import { motion, Easing, Variants } from 'framer-motion';
import TornPaper from '../components/UI/TornPaper';
import CursiveText from '../components/UI/CursiveText';
import { Reservation } from '../types';

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.6, 
      ease: 'easeOut' as Easing,
      type: "tween" as const
    }
  }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
      type: 'tween',
      ease: 'easeInOut'
    }
  }
};

const ReservationPage: React.FC = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: 2,
    special_requests: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [availableTimes, setAvailableTimes] = useState<string[]>([]);

  // Generate time slots from 12:00 to 22:00 every 30 minutes
  useEffect(() => {
    const times = [];
    for (let hour = 12; hour <= 22; hour++) {
      for (let minute of ['00', '30']) {
        if (hour === 22 && minute === '30') break;
        times.push(`${hour.toString().padStart(2, '0')}:${minute}`);
      }
    }
    setAvailableTimes(times);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'guests' ? parseInt(value, 10) : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      await supabaseService.createReservation({
        ...formData,
        guests: formData.guests || 2
      });
      setSubmitStatus('success');
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        guests: 2,
        special_requests: ''
      });
    } catch (error) {
      console.error('Error submitting reservation:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Get today's date in YYYY-MM-DD format for the date input min attribute
  const today = new Date().toISOString().split('T')[0];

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
                {t('makeReservation')}
              </CursiveText>
            </motion.div>
            <motion.h1 
              className="text-4xl md:text-6xl font-playfair font-bold text-white mt-4 mb-6"
              variants={fadeInUp}
            >
              {t('reservationTitle')}
            </motion.h1>
            <motion.div 
              className="w-24 h-1 bg-amber-400 mx-auto mb-8"
              variants={fadeInUp}
            />
            <motion.p 
              className="text-xl text-amber-100 max-w-3xl mx-auto"
              variants={fadeInUp}
            >
              {t('reservationSubtitle')}
            </motion.p>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-10">
        <TornPaper className="bg-amber-50/90 backdrop-blur-sm p-6 sm:p-8 md:p-10 lg:p-12">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px 0px" }}
            variants={staggerContainer}
          >
            {/* Reservation Form */}
            <motion.div 
              className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 sm:p-8 transform transition-all duration-500 hover:shadow-2xl"
              variants={fadeInUp}
            >
              <motion.h2 
                className="text-3xl font-playfair font-bold text-amber-900 mb-8 relative pb-4"
                variants={fadeInUp}
              >
                {t('bookATable')}
                <span className="absolute bottom-0 left-0 w-16 h-1 bg-amber-400 rounded-full"></span>
              </motion.h2>
              
              {submitStatus === 'success' && (
                <motion.div 
                  className="mb-6 p-4 bg-green-100 border border-green-200 text-green-700 rounded-lg flex items-start"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <Check className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">{t('reservationSuccessTitle')}</p>
                    <p className="text-sm mt-1">{t('reservationSuccessMessage')}</p>
                  </div>
                </motion.div>
              )}

              {submitStatus === 'error' && (
                <motion.div 
                  className="mb-6 p-4 bg-red-100 border border-red-200 text-red-700 rounded-lg flex items-start"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <AlertCircle className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">{t('error')}</p>
                    <p className="text-sm mt-1">{t('reservationErrorMessage')}</p>
                  </div>
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <motion.div variants={fadeInUp}>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('fullName')}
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
                      <User className="h-5 w-5" />
                    </div>
                  </div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                        <Mail className="h-5 w-5" />
                      </div>
                    </div>
                  </motion.div>

                  <motion.div variants={fadeInUp}>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      {t('phone')}
                    </label>
                    <div className="relative">
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 pl-12 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all bg-white/50 backdrop-blur-sm"
                        placeholder={t('yourPhone')}
                      />
                      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-amber-600">
                        <Phone className="h-5 w-5" />
                      </div>
                    </div>
                  </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <motion.div variants={fadeInUp}>
                    <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
                      {t('date')}
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        id="date"
                        name="date"
                        value={formData.date}
                        onChange={handleInputChange}
                        min={today}
                        required
                        className="w-full px-4 py-3 pl-12 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all bg-white/50 backdrop-blur-sm"
                      />
                      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-amber-600">
                        <Calendar className="h-5 w-5" />
                      </div>
                    </div>
                  </motion.div>

                  <motion.div variants={fadeInUp}>
                    <label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-2">
                      {t('time')}
                    </label>
                    <div className="relative">
                      <select
                        id="time"
                        name="time"
                        value={formData.time}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 pl-12 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all bg-white/50 backdrop-blur-sm appearance-none"
                      >
                        <option value="">{t('selectTime')}</option>
                        {availableTimes.map((time) => (
                          <option key={time} value={time}>
                            {time}
                          </option>
                        ))}
                      </select>
                      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-amber-600">
                        <Clock className="h-5 w-5" />
                      </div>
                      <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none">
                        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div variants={fadeInUp}>
                    <label htmlFor="guests" className="block text-sm font-medium text-gray-700 mb-2">
                      {t('guests')}
                    </label>
                    <div className="relative">
                      <select
                        id="guests"
                        name="guests"
                        value={formData.guests}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 pl-12 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all bg-white/50 backdrop-blur-sm appearance-none"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                          <option key={num} value={num}>
                            {num} {num === 1 ? t('person') : t('people')}
                          </option>
                        ))}
                        <option value="10+">10+ {t('people')}</option>
                      </select>
                      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-amber-600">
                        <Users className="h-5 w-5" />
                      </div>
                      <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none">
                        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                  </motion.div>
                </div>

                <motion.div variants={fadeInUp}>
                  <label htmlFor="special_requests" className="block text-sm font-medium text-gray-700 mb-2">
                    {t('specialRequests')} ({t('optional')})
                  </label>
                  <textarea
                    id="special_requests"
                    name="special_requests"
                    value={formData.special_requests}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all bg-white/50 backdrop-blur-sm"
                    placeholder={t('specialRequestsPlaceholder')}
                  />
                </motion.div>

                <motion.div variants={fadeInUp} className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 disabled:opacity-70 text-white font-semibold py-3 px-6 rounded-lg transition-all flex items-center justify-center space-x-2"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        {t('processing')}...
                      </>
                    ) : (
                      <>
                        {t('bookTable')}
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13a1 1 0 102 0V9.414l1.293 1.293a1 1 0 001.414-1.414z" clipRule="evenodd" />
                        </svg>
                      </>
                    )}
                  </button>
                </motion.div>
              </form>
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

export default ReservationPage;
