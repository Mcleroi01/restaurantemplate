import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Language, Translations } from '../types';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, Translations> = {
  en: {
    // Navigation
    home: 'Home',
    menu: 'Menu',
    about: 'About',
    contact: 'Contact',
    
    // Hero
    heroTitle: 'Authentic Flavors, Unforgettable Experience',
    heroSubtitle: 'Discover our passion for culinary excellence in every dish we serve',
    viewMenu: 'View Menu',
    exceptionalCulinaryExperience: 'An exceptional culinary experience',
    bookTable: 'Book a table',
    ourMenu: 'Our menu',
    discover: 'Discover',
    aboutSubtitle: 'Our journey, our passion, and the story behind our culinary excellence',
    
    // Menu Categories
    starters: 'Starters',
    mainCourses: 'Main Courses',
    desserts: 'Desserts',
    drinks: 'Drinks',
    
    // Menu Page
    menuSubtitle: 'Discover our selection of dishes prepared with fresh, seasonal ingredients',
    learnMore: 'Learn more',
    menuInPreparation: 'Menu in preparation',
    menuComingSoon: 'Our team is preparing a delicious selection for this category. Check back soon!',
    
    // About
    aboutTitle: 'Our Story',
    aboutText: 'Founded in 1985, our restaurant has been serving authentic cuisine with passion and dedication. We believe in using only the finest ingredients to create memorable dining experiences.',
    chefTitle: 'Meet Our Chef',
    chefName: 'Chef Maria Santos',
    chefBio: 'With over 20 years of culinary experience, Chef Maria brings traditional techniques with modern innovation to create extraordinary dishes.',
    ourValues: 'Our Values',
    sustainability: 'Sustainability',
    sustainabilityText: 'We are committed to sustainable practices, from sourcing local ingredients to minimizing waste in our operations.',
    community: 'Community',
    communityText: 'We believe in giving back to the community that has supported us throughout the years.',
    excellence: 'Excellence',
    excellenceText: 'We strive for excellence in every dish we serve and every guest we welcome.',
    
    // Contact
    contactTitle: 'Get in Touch',
    contactSubtitle: 'We\'d love to hear from you',
    name: 'Name',
    email: 'Email',
    message: 'Message',
    sendMessage: 'Send Message',
    messageSent: 'Message sent successfully!',
    
    // Footer
    openingHours: 'Opening Hours',
    followUs: 'Follow Us',
    
    // Common
    loading: 'Loading...',
    error: 'Something went wrong. Please try again.',
  },
  fr: {
    // Navigation
    home: 'Accueil',
    menu: 'Menu',
    about: 'À Propos',
    contact: 'Contact',
    
    // Hero
    heroTitle: 'Saveurs Authentiques, Expérience Inoubliable',
    heroSubtitle: 'Découvrez notre passion pour l\'excellence culinaire dans chaque plat que nous servons',
    viewMenu: 'Voir le Menu',
    exceptionalCulinaryExperience: 'Une expérience culinaire exceptionnelle',
    bookTable: 'Réserver une table',
    ourMenu: 'Notre carte',
    discover: 'Découvrir',
    aboutSubtitle: 'Notre voyage, notre passion et l\'histoire derrière notre excellence culinaire',
    
    // Menu Categories
    starters: 'Entrées',
    mainCourses: 'Plats Principaux',
    desserts: 'Desserts',
    drinks: 'Boissons',
    
    // Menu Page
    menuSubtitle: 'Découvrez notre sélection de plats préparés avec des ingrédients frais et de saison',
    learnMore: 'En savoir plus',
    menuInPreparation: 'Menu en préparation',
    menuComingSoon: 'Notre équipe est en train de préparer une délicieuse sélection pour cette catégorie. Revenez bientôt !',
    
    // About
    aboutTitle: 'Notre Histoire',
    aboutText: 'Fondé en 1985, notre restaurant sert une cuisine authentique avec passion et dévouement. Nous croyons en l\'utilisation des meilleurs ingrédients pour créer des expériences culinaires mémorables.',
    chefTitle: 'Rencontrez Notre Chef',
    chefName: 'Chef Maria Santos',
    chefBio: 'Avec plus de 20 ans d\'expérience culinaire, le Chef Maria apporte des techniques traditionnelles avec une innovation moderne pour créer des plats extraordinaires.',
    ourValues: 'Nos Valeurs',
    sustainability: 'Durabilité',
    sustainabilityText: 'Nous nous engageons dans des pratiques durables, de l\'approvisionnement en ingrédients locaux à la réduction des déchets dans nos opérations.',
    community: 'Communauté',
    communityText: 'Nous croyons en la rétroaction à la communauté qui nous a soutenus tout au long de ces années.',
    excellence: 'Excellence',
    excellenceText: 'Nous visons l\'excellence dans chaque plat que nous servons et chaque invité que nous accueillons.',
    
    // Contact
    contactTitle: 'Contactez-nous',
    contactSubtitle: 'Nous aimerions avoir de vos nouvelles',
    name: 'Nom',
    email: 'Email',
    message: 'Message',
    sendMessage: 'Envoyer le Message',
    messageSent: 'Message envoyé avec succès!',
    
    // Footer
    openingHours: 'Heures d\'Ouverture',
    followUs: 'Suivez-nous',
    
    // Common
    loading: 'Chargement...',
    error: 'Quelque chose s\'est mal passé. Veuillez réessayer.',
  },
  pt: {
    // Navigation
    home: 'Início',
    menu: 'Menu',
    about: 'Sobre',
    contact: 'Contato',
    
    // Hero
    heroTitle: 'Sabores Autênticos, Experiência Inesquecível',
    heroSubtitle: 'Descubra nossa paixão pela excelência culinária em cada prato que servimos',
    viewMenu: 'Ver Menu',
    exceptionalCulinaryExperience: 'Uma experiência culinária excepcional',
    bookTable: 'Reservar uma mesa',
    ourMenu: 'Nosso cardápio',
    discover: 'Descubra',
    aboutSubtitle: 'Nossa jornada, nossa paixão e a história por trás de nossa excelência culinária',
    
    // Menu Categories
    starters: 'Entradas',
    mainCourses: 'Pratos Principais',
    desserts: 'Sobremesas',
    drinks: 'Bebidas',
    
    // Menu Page
    menuSubtitle: 'Descubra nossa seleção de pratos preparados com ingredientes frescos e sazonais',
    learnMore: 'Saiba mais',
    menuInPreparation: 'Cardápio em preparação',
    menuComingSoon: 'Nossa equipe está preparando uma seleção deliciosa para esta categoria. Volte em breve!',
    
    // About
    aboutTitle: 'Nossa História',
    aboutText: 'Fundado em 1985, nosso restaurante tem servido culinária autêntica com paixão e dedicação. Acreditamos em usar apenas os melhores ingredientes para criar experiências gastronômicas memoráveis.',
    chefTitle: 'Conheça Nosso Chef',
    chefName: 'Chef Maria Santos',
    chefBio: 'Com mais de 20 anos de experiência culinária, a Chef Maria traz técnicas tradicionais com inovação moderna para criar pratos extraordinários.',
    ourValues: 'Nossos Valores',
    sustainability: 'Sustentabilidade',
    sustainabilityText: 'Estamos comprometidos com práticas sustentáveis, desde o fornecimento de ingredientes locais até a minimização de resíduos em nossas operações.',
    community: 'Comunidade',
    communityText: 'Acreditamos em retribuir à comunidade que nos apoiou ao longo dos anos.',
    excellence: 'Excelência',
    excellenceText: 'Buscamos a excelência em cada prato que servimos e em cada hóspede que recebemos.',
    
    // Contact
    contactTitle: 'Entre em Contato',
    contactSubtitle: 'Adoraríamos ouvir de você',
    name: 'Nome',
    email: 'Email',
    message: 'Mensagem',
    sendMessage: 'Enviar Mensagem',
    messageSent: 'Mensagem enviada com sucesso!',
    
    // Footer
    openingHours: 'Horário de Funcionamento',
    followUs: 'Siga-nos',
    
    // Common
    loading: 'Carregando...',
    error: 'Algo deu errado. Tente novamente.',
  }
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};