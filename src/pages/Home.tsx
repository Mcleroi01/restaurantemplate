import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Calendar, MapPin, Phone, Clock, Quote } from 'lucide-react';
import { Variants, Transition } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { motion } from 'framer-motion';
import TornPaper from '../components/UI/TornPaper';
import ElegantTitle from '../components/UI/ElegantTitle';
import CursiveText from '../components/UI/CursiveText';

// Animation variants with proper TypeScript types
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut' as const
    } as Transition
  }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    } as Transition
  }
};

const Home: React.FC = () => {
  const { t } = useLanguage();

  // Effet pour le défilement fluide
  useEffect(() => {
    // Smooth scroll pour les ancres
    document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e: Event) => {
        e.preventDefault();
        const targetId = anchor.getAttribute('href');
        if (!targetId) return;
        const target = document.querySelector(targetId);
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
    
    // Effet de chargement progressif des éléments
    const elements = document.querySelectorAll('.fade-in-up, .fade-in');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fadeIn');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    
    elements.forEach(el => observer.observe(el));
    
    return () => {
      elements.forEach(el => observer.unobserve(el));
    };
  }, []);

  return (
    <div className="font-sans w-full overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden" style={{ paddingTop: '6rem' }}>
        <div className="absolute inset-0">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-110"
            style={{
              backgroundImage: 'url("/images/hero-restaurant.jpg")',
              filter: 'brightness(0.7)'
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-black/60"></div>
          </div>
        </div>
        
        <motion.div 
          className="relative z-10 w-full text-center text-white max-w-5xl mx-auto px-6 py-12"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.div 
            className="mb-10"
            variants={fadeInUp}
          >
            <span className="inline-block px-6 py-2 text-sm font-medium text-amber-300 bg-amber-900/30 rounded-full border border-amber-700/50">
              {t('exceptionalCulinaryExperience')}
            </span>
          </motion.div>
          
          <motion.h1 
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 leading-tight tracking-tight"
            variants={fadeInUp}
          >
            {t('heroTitle')}
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl mb-12 text-gray-200 max-w-3xl mx-auto leading-relaxed"
            variants={fadeInUp}
          >
            {t('heroSubtitle')}
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row justify-center gap-4"
            variants={fadeInUp}
          >
            <Link
              to="/reservation"
              className="group relative inline-flex items-center justify-center bg-amber-700 hover:bg-amber-800 text-white px-8 py-4 rounded-full text-lg font-medium transition-all duration-300 overflow-hidden"
            >
              <span className="relative z-10">{t('bookTable')}</span>
              <span className="ml-3 group-hover:translate-x-1 transition-transform duration-300">
                <Calendar className="h-5 w-5" />
              </span>
              <span className="absolute inset-0 bg-gradient-to-r from-amber-600 to-amber-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            </Link>
            
            <Link
              to="/menu"
              className="group inline-flex items-center justify-center bg-transparent hover:bg-white/10 text-white border-2 border-white/20 hover:border-white/40 px-8 py-4 rounded-full text-lg font-medium transition-all duration-300"
            >
              <span className="mr-2">{t('ourMenu')}</span>
              <ChevronRight className="h-5 w-5 transform group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </motion.div>
          
          {/* Infos pratiques */}
          <motion.div 
            className="mt-16 pt-8 border-t border-white/10"
            variants={fadeInUp}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex items-center justify-center space-x-4">
                <div className="p-3 rounded-full bg-amber-700/30">
                  <MapPin className="h-6 w-6 text-amber-400" />
                </div>
                <div className="text-left">
                  <p className="text-sm text-gray-300">Adresse</p>
                  <p className="font-medium">15 Avenue des Champs-Élysées, 75008 Paris</p>
                </div>
              </div>
              
              <div className="flex items-center justify-center space-x-4">
                <div className="p-3 rounded-full bg-amber-700/30">
                  <Clock className="h-6 w-6 text-amber-400" />
                </div>
                <div className="text-left">
                  <p className="text-sm text-gray-300">Ouvert aujourd'hui</p>
                  <p className="font-medium">12:00 - 14:30 & 19:00 - 23:00</p>
                </div>
              </div>
              
              <div className="flex items-center justify-center space-x-4">
                <div className="p-3 rounded-full bg-amber-700/30">
                  <Phone className="h-6 w-6 text-amber-400" />
                </div>
                <div className="text-left">
                  <p className="text-sm text-gray-300">Réservation</p>
                  <p className="font-medium">+33 1 23 45 67 89</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* À propos */}
      <TornPaper className="bg-amber-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ElegantTitle 
            title="Une expérience culinaire inoubliable" 
            subtitle="Notre Histoire" 
          />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative overflow-hidden rounded-lg shadow-2xl">
                <img 
                  src="/images/restaurant-interior.jpg"
                  alt="Intérieur élégant de notre restaurant avec une belle vue sur la salle à manger"
                  width={800}
                  height={534}
                  loading="lazy"
                  className="w-full h-auto transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute -bottom-6 -right-6 bg-amber-700 text-white p-6 rounded-lg shadow-lg max-w-xs border-2 border-amber-600">
                  <p className="text-5xl font-display font-bold mb-1">15+</p>
                  <p className="text-sm font-medium text-amber-100">Années d'excellence culinaire</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <CursiveText className="block mb-6 text-4xl text-amber-800">
                L'art de la gastronomie
              </CursiveText>
              
              <div className="space-y-6 text-amber-900/90">
                <p className="text-lg leading-relaxed font-serif">
                  Fondé en 2010, <span className="font-semibold">L'Étoile d'Or</span> incarne l'excellence culinaire française. Notre chef étoilé, formé auprès des plus grands noms de la gastronomie, vous propose une expérience unique où se mêlent tradition et innovation.
                </p>
                
                <p className="text-lg leading-relaxed font-serif">
                  Nous sélectionnons avec une exigence sans compromis des produits frais, de saison et principalement locaux pour créer des plats qui racontent une histoire. Notre cave à vin, riche de plus de 500 références soigneusement choisies, saura parfaitement accompagner votre voyage culinaire.
                </p>
                
                <div className="pt-4">
                  <Link 
                    to="/about" 
                    className="inline-flex items-center text-amber-700 hover:text-amber-800 font-medium group font-display text-lg"
                  >
                    <span className="border-b border-transparent group-hover:border-amber-700 transition-all duration-300">
                      Découvrir notre histoire
                    </span>
                    <ChevronRight className="ml-2 h-5 w-5 transform group-hover:translate-x-2 transition-transform" />
                  </Link>
                </div>
              </div>
              
              {/* Signature du chef */}
              <div className="mt-12 pt-6 border-t border-amber-200">
                <div className="flex items-center">
                  <div className="h-12 w-12 rounded-full bg-amber-200 flex items-center justify-center text-amber-800 font-bold mr-4">
                    JC
                  </div>
                  <div>
                    <p className="font-display font-semibold text-amber-900">Jean-Christophe Martin</p>
                    <p className="text-sm text-amber-700">Chef étoilé & Fondateur</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </TornPaper>

      {/* Citation élégante */}
      <section className="py-24 bg-amber-50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-amber-300 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-amber-200 rounded-full filter blur-3xl"></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <Quote className="h-12 w-12 text-amber-300 mx-auto mb-8 opacity-70" />
          
          <CursiveText className="text-4xl md:text-5xl text-amber-900 leading-tight mb-8">
            La cuisine est l'art de transformer instantanément en bonheur des produits que la nature a mis des mois à façonner.
          </CursiveText>
          
          <div className="mt-10">
            <div className="h-12 w-12 mx-auto rounded-full overflow-hidden border-2 border-amber-200">
              <img 
                src="/images/chef-portrait.jpg"
                alt="Portrait du Chef Jean-Christophe Martin, étoilé au guide Michelin"
                width={100}
                height={100}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-4 font-display font-medium text-amber-900">Jean-Christophe Martin</p>
            <p className="text-sm text-amber-700">Chef étoilé & Fondateur</p>
          </div>
        </div>
      </section>

      {/* Spécialités */}
      <TornPaper className="bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ElegantTitle 
            title="Nos Créations Signature" 
            subtitle="Découvrez nos spécialités" 
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {[
              {
                name: 'Foie Gras Maison',
                description: 'Foie gras de canard mi-cuit, chutney de figues caramélisées, pain d\'épices et gelée de Sauternes',
                price: '38€',
                image: '/images/dish-foie-gras.jpg',
                category: 'Entrée'
              },
              {
                name: 'Saint-Jacques Rôties',
                description: 'Noix de Saint-Jacques dorées à la poêle, purée de céleri-rave vanillé, copeaux de jambon ibérique, émulsion au beurre blanc',
                price: '42€',
                image: '/images/dish-scallops.jpg',
                category: 'Plat'
              },
              {
                name: 'Déclinaison de Chocolat',
                description: 'Mousse légère au chocolat Grand Cru, croustillant praliné, sorbet cacao pur Caraïbe, éclats de fèves torréfiées',
                price: '22€',
                image: '/images/dessert-chocolate.jpg',
                category: 'Dessert'
              }
            ].map((item, index) => (
              <motion.div 
                key={index}
                className="group relative bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 h-full flex flex-col"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                <div className="relative h-64 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent z-10"></div>
                  <img 
                    src={item.image} 
                    alt={item.name}
                    width={400}
                    height={300}
                    loading="lazy"
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <span className="absolute top-4 right-4 bg-amber-600 text-white text-xs font-medium px-3 py-1 rounded-full z-20">
                    {item.category}
                  </span>
                </div>
                
                <div className="p-6 flex-grow flex flex-col">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-2xl font-display font-bold text-gray-900">{item.name}</h3>
                    <span className="text-amber-700 font-display font-medium text-xl whitespace-nowrap ml-4">
                      {item.price}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 mb-6 flex-grow">{item.description}</p>
                  
                  <Link 
                    to="/reservation" 
                    className="inline-flex items-center text-amber-700 hover:text-amber-800 font-medium group self-start mt-auto"
                  >
                    <span className="border-b border-transparent group-hover:border-amber-700 transition-all duration-300">
                      Réserver maintenant
                    </span>
                    <ChevronRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
                
                {/* Effet de brillance au survol */}
                <div className="absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="absolute -inset-full top-0 bg-gradient-to-r from-transparent via-white/30 to-transparent h-full w-1/2 -skew-x-12 transform group-hover:animate-shine"></div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            className="text-center mt-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link 
              to="/menu" 
              className="inline-flex items-center px-8 py-4 bg-amber-700 hover:bg-amber-800 text-white rounded-md font-medium transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-amber-900/20 group"
            >
              <span className="font-display tracking-wide">Découvrir tout le menu</span>
              <ChevronRight className="ml-3 h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </TornPaper>

      {/* CTA Réservation */}
      <section className="relative py-28 bg-amber-900 text-white overflow-hidden w-full" style={{ maxWidth: '100%' }}>
        {/* Arrière-plan avec effet de texture */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('/images/restaurant-bg.jpg')] bg-cover bg-center opacity-10"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-amber-900/90 to-amber-800/90"></div>
          
          {/* Éléments décoratifs */}
          <div className="absolute -top-20 -right-20 w-96 h-96 bg-amber-700/20 rounded-full filter blur-3xl"></div>
          <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-amber-600/20 rounded-full filter blur-3xl"></div>
          
          {/* Motif de points subtil */}
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
            backgroundSize: '30px 30px'
          }}></div>
        </div>
        
        <div className="max-w-6xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="mb-4"
            >
              <CursiveText className="text-4xl md:text-5xl text-gray-200">
                Une expérience à savourer
              </CursiveText>
            </motion.div>
            
            <motion.h2 
              className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-8 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Prêt pour un <span className="text-amber-300">voyage culinaire</span> inoubliable ?
            </motion.h2>
            
            <motion.div 
              className="w-24 h-1 bg-amber-400 mx-auto my-10"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            />
            
            <motion.p 
              className="text-xl md:text-2xl text-amber-100 mb-12 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Réservez votre table dès maintenant et laissez-nous vous faire vivre une expérience gastronomique exceptionnelle où chaque détail compte.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            >
              <Link 
                to="/reservation" 
                className="group relative px-10 py-5 bg-amber-600 hover:bg-amber-700 text-white font-medium rounded-md transition-all duration-300 flex items-center justify-center gap-3 overflow-hidden transform hover:scale-105 shadow-xl hover:shadow-amber-900/30"
              >
                <span className="relative z-10 flex items-center">
                  <Calendar className="h-6 w-6 mr-2" />
                  <span className="font-display tracking-wide text-lg">Réserver une table</span>
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-amber-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              </Link>
              
              <Link 
                to="/contact" 
                className="group relative px-10 py-5 bg-transparent border-2 border-amber-200/50 hover:border-amber-100 text-white font-medium rounded-md transition-all duration-300 flex items-center justify-center gap-3 hover:bg-white/5"
              >
                <span className="font-display tracking-wide text-lg">Nous contacter</span>
                <ChevronRight className="h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
            
            <motion.div 
              className="mt-12 text-amber-200/70 text-sm"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <p>Ou appelez-nous au <a href="tel:+33123456789" className="text-white hover:text-amber-300 underline underline-offset-4">01 23 45 67 89</a></p>
              <p className="mt-2">Service du mardi au dimanche, de 12h à 14h et de 19h à 22h</p>
            </motion.div>
          </div>
        </div>
        
        {/* Élément décoratif en bas */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-amber-50/5 backdrop-blur-sm"></div>
      </section>

      <section className="py-20 bg-amber-600 w-full">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">Ready for an Unforgettable Experience?</h2>
          <p className="text-xl text-amber-100 mb-8">
            Join us for a culinary journey that will delight your senses and create lasting memories.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/menu"
              className="bg-white text-amber-600 hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
            >
              Explore Our Menu
            </Link>
            <Link
              to="/reservation"
              className="border-2 border-white text-white hover:bg-white hover:text-amber-600 px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
            >
              Make a Reservation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;