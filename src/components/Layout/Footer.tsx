import React, { useEffect, useState } from 'react';
import { Facebook, Instagram, Twitter, Clock, MapPin, Phone, Mail, ChefHat } from 'lucide-react';
// import { useLanguage } from '../../contexts/LanguageContext';
import { supabaseService } from '../../services/supabaseService';
import { OpeningHours } from '../../types';
import { motion, Variants } from 'framer-motion';

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const Footer: React.FC = () => {
  // La variable t est commentée car elle n'est pas utilisée pour le moment
  // mais sera nécessaire pour les traductions futures
  // const { t } = useLanguage();
  const [openingHours, setOpeningHours] = useState<OpeningHours[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOpeningHours = async () => {
      try {
        const hours = await supabaseService.getOpeningHours();
        setOpeningHours(hours);
      } catch (error) {
        console.error('Error fetching opening hours:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOpeningHours();
  }, []);

  return (
    <footer className="bg-gray-900 text-white pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px 0px -100px 0px" }}
          variants={staggerContainer}
        >
          {/* Restaurant Info */}
          <motion.div variants={fadeInUp} className="md:col-span-2 lg:col-span-1 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-full bg-amber-700/20">
                <ChefHat className="h-6 w-6 text-amber-400" />
              </div>
              <h3 className="text-2xl font-serif font-bold tracking-tight bg-gradient-to-r from-amber-400 to-amber-300 bg-clip-text text-transparent">
                Élégance
              </h3>
            </div>
            <p className="text-gray-300 leading-relaxed text-justify">
              Une expérience culinaire exceptionnelle où l'art de la gastronomie rencontre l'élégance. 
              Notre chef étoilé crée des plats raffinés à partir des meilleurs ingrédients de saison.
            </p>
            <div className="flex space-x-3 pt-2">
              {[
                { icon: Facebook, url: "#" },
                { icon: Instagram, url: "#" },
                { icon: Twitter, url: "#" }
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  className="p-2.5 rounded-xl bg-gray-800/50 hover:bg-amber-700/30 text-gray-300 hover:text-white transition-all duration-300 transform hover:-translate-y-1"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Opening Hours */}
          <motion.div variants={fadeInUp} className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-full bg-amber-700/20">
                <Clock className="h-5 w-5 text-amber-400" />
              </div>
              <h3 className="text-xl font-semibold font-serif tracking-wide text-gray-200">
                Horaires d'ouverture
              </h3>
            </div>
            {loading ? (
              <div className="space-y-3">
                {[...Array(7)].map((_, i) => (
                  <div key={i} className="h-10 bg-gray-800/30 rounded-lg animate-pulse"></div>
                ))}
              </div>
            ) : (
              <div className="space-y-2.5">
                {openingHours.map((hours) => {
                  const isToday = new Date().toLocaleString('fr-FR', { weekday: 'long' }).toLowerCase() === hours.day.toLowerCase();
                  return (
                    <motion.div 
                      key={hours.id}
                      whileHover={{ x: 5 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                      className={`flex justify-between items-center py-2.5 px-4 rounded-xl transition-all ${
                        isToday 
                          ? 'bg-gradient-to-r from-amber-900/40 to-amber-800/20 border-l-4 border-amber-400 shadow-lg' 
                          : 'hover:bg-gray-800/40 hover:shadow-md'
                      }`}
                    >
                      <span className={`text-sm font-medium ${isToday ? 'text-amber-300' : 'text-gray-300'}`}>
                        {hours.day.charAt(0).toUpperCase() + hours.day.slice(1)}
                      </span>
                      <span className={`text-sm font-medium px-3 py-1 rounded-full ${
                        isToday 
                          ? 'bg-amber-500/20 text-amber-300' 
                          : 'bg-gray-800/50 text-gray-400'
                      }`}>
                        {hours.open_time} - {hours.close_time}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={fadeInUp} className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-full bg-amber-700/20">
                <MapPin className="h-5 w-5 text-amber-400" />
              </div>
              <h3 className="text-xl font-semibold font-serif tracking-wide text-gray-200">
                Contact & Accès
              </h3>
            </div>
            <div className="space-y-5">
              <motion.div 
                className="group flex items-start space-x-4 p-3.5 rounded-xl hover:bg-gray-800/40 transition-all duration-300"
                whileHover={{ x: 5 }}
              >
                <div className="p-2.5 rounded-lg bg-amber-900/30 text-amber-400 group-hover:bg-amber-700/30 transition-colors">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-100 mb-1">Notre adresse</h4>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    15 Avenue des Champs-Élysées<br />75008 Paris, France
                  </p>
                </div>
              </motion.div>

              <motion.a 
                href="tel:+33123456789" 
                className="group flex items-center space-x-4 p-3.5 rounded-xl hover:bg-gray-800/40 transition-all duration-300 block"
                whileHover={{ x: 5 }}
              >
                <div className="p-2.5 rounded-lg bg-amber-900/30 text-amber-400 group-hover:bg-amber-700/30 transition-colors">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-100 mb-0.5">Réservation</h4>
                  <p className="text-amber-300 font-medium text-sm">
                    +33 1 23 45 67 89
                  </p>
                </div>
              </motion.a>

              <motion.a 
                href="mailto:contact@elegance-restaurant.com" 
                className="group flex items-center space-x-4 p-3.5 rounded-xl hover:bg-gray-800/40 transition-all duration-300 block"
                whileHover={{ x: 5 }}
              >
                <div className="p-2.5 rounded-lg bg-amber-900/30 text-amber-400 group-hover:bg-amber-700/30 transition-colors">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-100 mb-0.5">Email</h4>
                  <p className="text-amber-300 text-sm">
                    contact@elegance-restaurant.com
                  </p>
                </div>
              </motion.a>
            </div>
          </motion.div>
        </motion.div>

        <motion.div 
          className="border-t border-gray-800/50 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-center md:text-left text-gray-400">
            &copy; {new Date().getFullYear()} Élégance Restaurant. Tous droits réservés.
          </p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-4 md:mt-0">
            <a href="#" className="hover:text-amber-400 transition-colors hover:underline underline-offset-4 decoration-amber-400/50">
              Mentions légales
            </a>
            <a href="#" className="hover:text-amber-400 transition-colors hover:underline underline-offset-4 decoration-amber-400/50">
              Politique de confidentialité
            </a>
            <a href="#" className="hover:text-amber-400 transition-colors hover:underline underline-offset-4 decoration-amber-400/50">
              Conditions générales
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;