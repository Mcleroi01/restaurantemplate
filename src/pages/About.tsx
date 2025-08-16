import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { motion } from 'framer-motion';
import CursiveText from '../components/UI/CursiveText';
import TornPaper from '../components/UI/TornPaper';

const About: React.FC = () => {
  const { t } = useLanguage();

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

  return (
    <div className="bg-amber-50 min-h-screen">
      {/* Hero Section */}
      <div className="relative  py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-110"
            style={{
              backgroundImage: 'url("https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop")',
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
                {t('welcome')}
              </CursiveText>
            </motion.div>
            <motion.h1
              className="text-4xl md:text-6xl font-playfair font-bold text-white mt-4 mb-6"
              variants={fadeInUp}
            >
              {t('aboutTitle')}
            </motion.h1>
            <motion.div variants={fadeInUp}>
              <div className="w-24 h-1 bg-amber-400 mx-auto mb-8"></div>
            </motion.div>
            <motion.p
              className="text-xl text-amber-100 max-w-3xl mx-auto mb-8"
              variants={fadeInUp}
            >
              {t('aboutSubtitle')}
            </motion.p>
          </motion.div>
        </div>
      </div>

      {/* Our Story Section */}
      <div className="relative py-20 bg-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <TornPaper className="bg-amber-50/80 backdrop-blur-sm">
            <motion.div
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.div variants={fadeInUp} className="space-y-6">
                <CursiveText className="text-amber-600">{t('discover')}</CursiveText>
                <h2 className="text-4xl md:text-5xl font-playfair font-bold text-amber-900">
                  {t('aboutTitle')}
                </h2>
                <div className="w-24 h-1 bg-amber-400 mb-8"></div>

                <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
                  <p>{t('aboutText')}</p>
                  <p>{t('aboutText2')}</p>
                  <p>
                    Notre engagement envers l'excellence va au-delà de la cuisine. Nous avons créé une atmosphère chaleureuse
                    et accueillante où les familles et les amis peuvent se réunir pour partager des repas mémorables
                    et créer des liens durables.
                  </p>
                  <p>
                    Chaque plat raconte une histoire de tradition, d'innovation et du talent artistique de notre
                    équipe culinaire. Nous sommes fiers de soutenir les agriculteurs et fournisseurs locaux,
                    garantissant que nos ingrédients sont non seulement frais mais aussi issus de sources durables.
                  </p>
                </div>
              </motion.div>

              <motion.div
                className="relative"
                variants={fadeInUp}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl transform rotate-1 hover:rotate-0 transition-transform duration-500">
                  <img
                    src="https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                    alt="Intérieur du restaurant"
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-amber-100 rounded-full opacity-70 -z-10"></div>
                <div className="absolute -top-6 -left-6 w-24 h-24 bg-amber-200 rounded-full opacity-50 -z-10"></div>
              </motion.div>
            </motion.div>
          </TornPaper>
        </div>
      </div>

      {/* Chef Section */}
      <div className="relative py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <TornPaper className="bg-white/80 backdrop-blur-sm">
            <motion.div
              className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.div
                className="relative z-10"
                variants={fadeInUp}
              >
                <div className="bg-amber-50 p-1 rounded-2xl shadow-xl transform -rotate-1 hover:rotate-0 transition-transform duration-500">
                  <div className="relative overflow-hidden rounded-xl">
                    <img
                      src="https://images.pexels.com/photos/887827/pexels-photo-887827.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop"
                      alt={t('chefName')}
                      className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <h3 className="text-2xl font-bold">{t('chefName')}</h3>
                      <p className="text-amber-300">{t('chefTitle')}</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                variants={fadeInUp}
                className="space-y-6"
              >
                <CursiveText className="text-amber-600">
                  {t('chefTitle')}
                </CursiveText>
                <h2 className="text-4xl font-playfair font-bold text-gray-900">
                  {t('chefName')}
                </h2>
                <div className="w-16 h-1 bg-amber-400 mb-8"></div>

                <div className="space-y-6 text-gray-700">
                  <p>{t('chefBio')}</p>
                  <p>
                    Le parcours culinaire du Chef Maria a commencé dans la cuisine de sa grand-mère, où elle a appris
                    l'importance d'utiliser des ingrédients frais et de qualité et de cuisiner avec amour. Elle s'est
                    formée dans des cuisines renommées à travers l'Europe et apporte un mélange unique de techniques
                    classiques et de touche contemporaine à chaque plat.
                  </p>
                  <p>
                    Sa philosophie s'articule autour du respect des ingrédients, de l'honneur des traditions et de la
                    création de plats qui ne se contentent pas de satisfaire le palais, mais qui nourrissent également l'âme.
                    Sous sa direction, notre cuisine est devenue un lieu de créativité, de précision et de passion.
                  </p>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((item) => (
                      <div key={item} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                        <img
                          src={`https://randomuser.me/api/portraits/${item % 2 === 0 ? 'men' : 'women'}/${item}0.jpg`}
                          alt={`Membre de l'équipe ${item}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="text-sm text-gray-600">
                    <p className="font-medium">Notre équipe d'experts</p>
                    <p>Des professionnels passionnés</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </TornPaper>
        </div>
      </div>

      {/* Values Section */}
      <div className="py-20 bg-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <TornPaper className="bg-amber-50/80 backdrop-blur-sm">
            <motion.div
              className="text-center mb-16"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.div variants={fadeInUp}>
                <CursiveText className="text-amber-600">Nos valeurs fondamentales</CursiveText>
              </motion.div>
              <motion.h2
                variants={fadeInUp}
                className="text-4xl font-playfair font-bold text-amber-900 mb-6"
              >
                {t('ourValues')}
              </motion.h2>
              <motion.div
                variants={fadeInUp}
                className="w-24 h-1 bg-amber-400 mx-auto mb-8"
              ></motion.div>
              <motion.p
                variants={fadeInUp}
                className="text-xl text-gray-600 max-w-3xl mx-auto"
              >
                Ce qui nous guide et nous inspire chaque jour
              </motion.p>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              {[
                {
                  icon: '🌱',
                  title: t('sustainability'),
                  description: t('sustainabilityText')
                },
                {
                  icon: '❤️',
                  title: t('community'),
                  description: t('communityText')
                },
                {
                  icon: '🌟',
                  title: t('excellence'),
                  description: t('excellenceText')
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
                  variants={fadeInUp}
                  whileHover={{ y: -10, transition: { duration: 0.3 } }}
                >
                  <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">
                    {item.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-amber-900 text-center mb-4">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-center">{item.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </TornPaper>
        </div>
      </div>
    </div>
  );
};

export default About;
