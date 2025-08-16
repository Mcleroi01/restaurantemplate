const fs = require('fs');
const path = require('path');
const https = require('https');
const sharp = require('sharp');

// Créer le dossier d'images s'il n'existe pas
const imagesDir = path.join(__dirname, '..', 'public', 'images');
if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir, { recursive: true });
}

// Liste des images à télécharger avec leurs URLs et paramètres d'optimisation
const images = [
  {
    url: 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg',
    filename: 'hero-restaurant.jpg',
    width: 1920,
    height: 1080,
    quality: 80
  },
  {
    url: 'https://images.pexels.com/photos/262047/pexels-photo-262047.jpeg',
    filename: 'restaurant-interior.jpg',
    width: 1200,
    height: 800,
    quality: 85
  },
  {
    url: 'https://images.unsplash.com/photo-1581299894007-aaa50297cf16',
    filename: 'chef-portrait.jpg',
    width: 400,
    height: 400,
    quality: 90
  },
  {
    url: 'https://images.pexels.com/photos/361184/asparagus-steak-veal-steak-veal-veal-rack-361184.jpeg',
    filename: 'dish-foie-gras.jpg',
    width: 800,
    height: 600,
    quality: 85
  },
  {
    url: 'https://images.pexels.com/photos/262047/pexels-photo-262047.jpeg',
    filename: 'dish-scallops.jpg',
    width: 800,
    height: 600,
    quality: 85
  },
  {
    url: 'https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg',
    filename: 'dessert-chocolate.jpg',
    width: 800,
    height: 600,
    quality: 85
  },
  {
    url: 'https://images.pexels.com/photos/262047/pexels-photo-262047.jpeg',
    filename: 'restaurant-bg.jpg',
    width: 1920,
    height: 1080,
    quality: 70
  }
];

// Fonction pour télécharger une image
function downloadImage({ url, filename, width, height, quality }) {
  return new Promise((resolve, reject) => {
    const filePath = path.join(imagesDir, filename);
    const file = fs.createWriteStream(filePath);
    
    https.get(url, (response) => {
      response.pipe(file);
      
      file.on('finish', () => {
        file.close(async () => {
          console.log(`Téléchargement de ${filename} terminé.`);
          
          // Optimiser l'image avec sharp
          try {
            await sharp(filePath)
              .resize(width, height, {
                fit: 'cover',
                position: 'center'
              })
              .jpeg({ 
                quality,
                mozjpeg: true,
                progressive: true,
                optimizeScans: true
              })
              .toFile(filePath + '.optimized');
              
            // Remplacer l'original par l'optimisée
            fs.renameSync(filePath + '.optimized', filePath);
            console.log(`Optimisation de ${filename} terminée.`);
            resolve();
          } catch (error) {
            console.error(`Erreur lors de l'optimisation de ${filename}:`, error);
            reject(error);
          }
        });
      });
    }).on('error', (error) => {
      fs.unlink(filePath, () => {});
      reject(error);
    });
  });
}

// Télécharger toutes les images
async function downloadAllImages() {
  try {
    for (const image of images) {
      await downloadImage(image);
    }
    console.log('Toutes les images ont été téléchargées et optimisées avec succès !');
  } catch (error) {
    console.error('Une erreur est survenue lors du téléchargement des images :', error);
  }
}

downloadAllImages();
