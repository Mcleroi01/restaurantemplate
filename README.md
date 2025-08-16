# Bella Vista Restaurant Website

Un site web de restaurant élégant et mystérieux, construit avec React, TypeScript, Tailwind CSS et Supabase. Ce projet met en valeur une expérience utilisateur sophistiquée avec des animations fluides, une typographie raffinée et des effets visuels soignés.

## Fonctionnalités

- **Design sophistiqué** avec animations fluides et transitions élégantes
- **Typographie raffinée** utilisant Playfair Display, Great Vibes et Cormorant Garamond
- **Effets visuels** : papier déchiré, surlignage doré, animations douces
- **Design entièrement réactif** optimisé pour tous les appareils
- **Menu dynamique** avec catégories et filtrage
- **Formulaire de contact** avec intégration Supabase
- **Informations du restaurant** et profils des chefs
- **Heures d'ouverture** chargées dynamiquement depuis la base de données

## Palette de couleurs

- **Or** (`#c5a47e`) : Accents et éléments d'interface
- **Papier** (`#f5f2e9`) : Arrière-plan principal
- **Encre** (`#2a2118`) : Texte principal
- **Foncé** (`#1a1a1a`) : Textes et éléments sombres

## Stack technique

- **Frontend** : React 18, TypeScript, Tailwind CSS  
- **Animations** : Framer Motion  
- **Typographie** : Google Fonts (Playfair Display, Great Vibes, Cormorant Garamond)  
- **Backend** : Supabase (PostgreSQL)  
- **Routage** : React Router DOM  
- **Icônes** : Lucide React  
- **Outils de build** : Vite, PostCSS

## Personnalisation de l'interface

### Polices

Le projet utilise trois polices principales :

1. **Playfair Display** : Pour les titres principaux  
2. **Great Vibes** : Pour les éléments en cursive et les accents  
3. **Cormorant Garamond** : Pour le texte courant

### Composants UI personnalisés

- **TornPaper** : Effet de papier déchiré pour les sections  
- **ElegantTitle** : Titres avec sous-titres animés  
- **CursiveText** : Texte en cursive avec animation d'apparition

### Animations personnalisées

- **shine** : Effet de brillance au survol  
- **float** : Légère animation de flottement  
- **pulse** : Pulsation douce  
- **fadeInUp** : Apparition en fondu depuis le bas

## Démarrage rapide

### Prérequis

- Node.js 18+ 
- Un compte et projet Supabase
- Un accès administrateur pour installer les dépendances (nécessite des privilèges d'exécution de scripts)

### Installation

1. Cloner le dépôt
2. Installer les dépendances :
   ```bash
   npm install
   ```

3. Configuration des variables d'environnement :
   - Copier `.env.example` vers `.env`
   - Ajouter votre URL de projet Supabase et la clé anonyme

4. Configuration de Supabase :
   - Exécuter le fichier de migration dans l'éditeur SQL de Supabase
   - Cela créera les tables nécessaires et des données d'exemple

5. Démarrer le serveur de développement :
   ```bash
   npm run dev
   ```

6. Ouvrir [http://localhost:5173](http://localhost:5173) dans votre navigateur.

## Configuration du linter CSS

Le projet inclut une configuration StyleLint pour la validation CSS. Pour l'installer :

1. Installez les dépendances suivantes :
   ```bash
   npm install -D stylelint stylelint-config-standard-scss postcss-scss
   ```

2. La configuration est déjà définie dans `.stylelintrc.json`

## Personnalisation avancée

### Couleurs

Modifiez `tailwind.config.js` pour mettre à jour la palette de couleurs :

```js
theme: {
  extend: {
    colors: {
      gold: {
        // Nuances d'or personnalisées
      },
      // Autres couleurs...
    }
  }
}
```


### Polices

Les polices sont configurées dans `global.css` :

```css
:root {
  --font-display: 'Playfair Display', serif;
  --font-cursive: 'Great Vibes', cursive;
  --font-body: 'Cormorant Garamond', serif;
}
```


## Structure du projet

- `/src/components` : Composants réutilisables
  - `/UI` : Composants d'interface utilisateur personnalisés
- `/src/pages` : Pages de l'application
- `/src/styles` : Fichiers de style globaux
- `/public` : Ressources statiques (images, polices, etc.)

## Database Schema

The application uses three main tables:

- **menu_items**: Restaurant menu with categories, descriptions, and prices
- **contact_messages**: Customer inquiries and messages
- **opening_hours**: Restaurant operating hours by day

## Déploiement

This project is ready for deployment on platforms like:

- Vercel
- Netlify
- Railway
- Any static hosting service

Build the project for production:
```bash
npm run build
```

## Environment Variables

- `VITE_SUPABASE_URL`: Your Supabase project URL
- `VITE_SUPABASE_ANON_KEY`: Your Supabase anonymous key

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.