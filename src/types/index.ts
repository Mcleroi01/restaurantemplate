export interface MenuItem {
  id: string;
  category: 'starters' | 'main_courses' | 'desserts' | 'drinks';
  name: string;
  description: string;
  price: number;
  image_url: string;
}

export interface ContactMessage {
  id?: string;
  name: string;
  email: string;
  message: string;
  created_at?: string;
}

export interface OpeningHours {
  id: string;
  day: string;
  open_time: string;
  close_time: string;
}

export interface Reservation {
  id?: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  special_requests?: string;
  status?: 'pending' | 'confirmed' | 'cancelled';
  created_at?: string;
  updated_at?: string;
}

export type Language = 'en' | 'fr' | 'pt';

export interface Translations {
  // Navigation
  home: string;
  menu: string;
  about: string;
  contact: string;
  
  // Hero
  heroTitle: string;
  heroSubtitle: string;
  viewMenu: string;
  exceptionalCulinaryExperience: string;
  bookTable: string;
  ourMenu: string;
  discover: string;
  aboutSubtitle: string;
  
  // Menu Categories
  starters: string;
  mainCourses: string;
  desserts: string;
  drinks: string;
  
  // Menu Page
  menuSubtitle: string;
  learnMore: string;
  menuInPreparation: string;
  menuComingSoon: string;
  
  // About
  aboutTitle: string;
  aboutText: string;
  chefTitle: string;
  chefName: string;
  chefBio: string;
  ourValues: string;
  sustainability: string;
  sustainabilityText: string;
  community: string;
  communityText: string;
  excellence: string;
  excellenceText: string;
  
  // Contact
  contactTitle: string;
  contactSubtitle: string;
  name: string;
  email: string;
  message: string;
  sendMessage: string;
  messageSent: string;
  
  // Footer
  openingHours: string;
  followUs: string;
  
  // Common
  loading: string;
  error: string;
}