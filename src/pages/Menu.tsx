import React, { useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { supabaseService } from '../services/supabaseService';
import { MenuItem } from '../types';
import { motion } from 'framer-motion';
import TornPaper from '../components/UI/TornPaper';
import CursiveText from '../components/UI/CursiveText';

// Définition du type pour les catégories de menu
type MenuCategory = {
  id: string;
  label: string;
};

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6 }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3
    }
  }
};

const menuItemVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5
    }
  })
};

const Menu: React.FC = () => {
  const { t } = useLanguage();
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('starters');

  // Utilisation du type MenuCategory pour le tableau des catégories
  const categories: MenuCategory[] = [
    { id: 'starters', label: t('starters') },
    { id: 'main_courses', label: t('mainCourses') },
    { id: 'desserts', label: t('desserts') },
    { id: 'drinks', label: t('drinks') },
  ];

  useEffect(() => {
    const fetchMenuItems = async () => {
      try {
        setLoading(true);
        const items = await supabaseService.getMenuItems();
        setMenuItems(items);
      } catch (err) {
        setError(t('error'));
        console.error('Error fetching menu items:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMenuItems();
  }, [t]);

  // Filtrage des éléments du menu par catégorie active
  const filteredItems = menuItems.filter((item: MenuItem) => item.category === activeCategory);

  // État de chargement
  if (loading) {
    return (
      <motion.div 
        className="min-h-screen flex items-center justify-center bg-amber-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div className="text-center">
          <motion.div 
            className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-amber-600 mx-auto mb-6"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
          <motion.p 
            className="text-gray-700 text-lg font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {t('loading')}
          </motion.p>
        </div>
      </motion.div>
    );
  }

  if (error) {
    return (
      <motion.div 
        className="min-h-screen flex items-center justify-center bg-amber-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <TornPaper className="bg-white/80 p-8 max-w-2xl mx-4">
          <motion.div 
            className="text-center"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div 
              className="text-red-600 text-6xl mb-6"
              variants={fadeInUp}
            >
              ⚠️
            </motion.div>
            <motion.h2 
              className="text-2xl font-playfair font-bold text-amber-900 mb-4"
              variants={fadeInUp}
            >
              Oups, une erreur est survenue
            </motion.h2>
            <motion.p 
              className="text-gray-700 mb-6"
              variants={fadeInUp}
            >
              {error}
            </motion.p>
            <motion.button
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-amber-600 text-white rounded-full hover:bg-amber-700 transition-colors duration-300"
              variants={fadeInUp}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Réessayer
            </motion.button>
          </motion.div>
        </TornPaper>
      </motion.div>
    );
  }

  // Group menu items by category
  const menuByCategory = menuItems.reduce<Record<string, MenuItem[]>>((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div className="bg-amber-50 min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-amber-900 py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-110"
            style={{
              backgroundImage: 'url(https://images.pexels.com/photos/262047/pexels-photo-262047.jpeg?auto=compress&cs=tinysrgb&w=1600&h=400&fit=crop)',
              filter: 'brightness(0.7)'
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-black/60"></div>
          </div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="max-w-3xl mx-auto"
          >
            <motion.div variants={fadeInUp}>
              <CursiveText className="text-amber-300 text-2xl md:text-3xl">
                {t('discover')}
              </CursiveText>
            </motion.div>
            <motion.h1 
              className="text-4xl md:text-6xl font-playfair font-bold text-white mt-4 mb-6"
              variants={fadeInUp}
            >
              {t('menu')}
            </motion.h1>
            <motion.div variants={fadeInUp}>
              <div className="w-24 h-1 bg-amber-400 mx-auto mb-8"></div>
            </motion.div>
            <motion.p 
              className="text-xl text-amber-100 max-w-3xl mx-auto mb-8"
              variants={fadeInUp}
            >
              {t('menuSubtitle')}
            </motion.p>
          </motion.div>
        </div>
      </div>

      {/* Menu Categories */}
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <TornPaper className="bg-amber-50/80 backdrop-blur-sm p-8 sm:p-12">
            <motion.div 
              className="text-center mb-16"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.div variants={fadeInUp}>
                <CursiveText className="text-amber-600 text-2xl">Notre sélection</CursiveText>
              </motion.div>
              <motion.h2 
                variants={fadeInUp} 
                className="text-4xl font-playfair font-bold text-amber-900 mb-6"
              >
                {t('ourMenu')}
              </motion.h2>
              <motion.div 
                variants={fadeInUp} 
                className="w-24 h-1 bg-amber-400 mx-auto mb-8"
              ></motion.div>
              <motion.p 
                variants={fadeInUp} 
                className="text-xl text-gray-600 max-w-3xl mx-auto"
              >
                Découvrez nos plats préparés avec des ingrédients frais et locaux
              </motion.p>
            </motion.div>

            {/* Category Filter Buttons */}
            <motion.div 
              className="flex flex-wrap justify-center gap-3 mb-16"
              variants={fadeInUp}
            >
              {categories.map((category) => (
                <motion.button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                    activeCategory === category.id
                      ? 'bg-amber-600 text-white shadow-lg shadow-amber-200'
                      : 'bg-white text-amber-700 hover:bg-amber-50 border border-amber-100 hover:border-amber-200'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {category.label}
                </motion.button>
              ))}
            </motion.div>

            {/* Menu Items Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredItems.length > 0 ? (
                filteredItems.map((item, index) => (
                  <motion.div 
                    key={item.id}
                    className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px 0px" }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <div className="h-60 bg-gray-100 overflow-hidden relative">
                      <img
                        src={item.image_url || 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80'}
                        alt={item.name}
                        className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent z-10"></div>
                      <div className="absolute bottom-0 left-0 right-0 p-4 z-20">
                        <span className="inline-block px-3 py-1 bg-amber-500 text-white text-xs font-semibold rounded-full">
                          {item.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="text-xl font-bold text-gray-900 font-playfair">{item.name}</h3>
                        <span className="text-xl font-bold text-amber-600">
                          {item.price.toFixed(2)} €
                        </span>
                      </div>
                      <p className="text-gray-600 leading-relaxed mb-4">{item.description}</p>
                      <button className="text-amber-600 hover:text-amber-700 font-medium flex items-center group">
                        En savoir plus
                        <svg className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="col-span-full text-center py-16">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-amber-100 mb-4">
                    <svg className="w-10 h-10 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-700 mb-2">{t('menuInPreparation')}</h3>
                  <p className="text-gray-500 max-w-md mx-auto">
                    {t('menuComingSoon')}
                  </p>
                </div>
              )}
            </div>
          </TornPaper>
        </div>
      </div>

      {/* Call to Action */}
      <div className="relative py-20 bg-amber-900 text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4yIj48cGF0aCBkPSJNMjEgMzJjMC0yLjIwOS0xLjc5MS00LTQtNHMtNCAxLjc5MS00IDQgMS43OTEgNCA0IDQgNC0xLjc5MSA0LTR6Ii8+PC9nPjwvZz48L3N2Zz4=')]"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="max-w-4xl mx-auto"
          >
            <motion.h2 
              className="text-3xl md:text-4xl font-playfair font-bold mb-6"
              variants={fadeInUp}
            >
              Prêt à réserver votre table ?
            </motion.h2>
            <motion.p 
              className="text-xl text-amber-100 mb-8 max-w-2xl mx-auto"
              variants={fadeInUp}
            >
              Découvrez une expérience culinaire exceptionnelle dans un cadre élégant et chaleureux.
            </motion.p>
            <motion.div variants={fadeInUp}>
              <a
                href="/reservation"
                className="inline-block bg-amber-500 hover:bg-amber-600 text-white font-medium px-8 py-4 rounded-full transition-colors duration-300 text-lg"
              >
                Réserver maintenant
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Menu;