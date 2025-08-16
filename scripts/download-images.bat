@echo off
setlocal enabledelayedexpansion

REM Créer le dossier d'images s'il n'existe pas
if not exist "public\images" mkdir "public\images"

echo Téléchargement des images...

REM Télécharger chaque image
curl -L "https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg" -o "public\images\hero-restaurant.jpg"
echo Téléchargé: hero-restaurant.jpg

curl -L "https://images.pexels.com/photos/262047/pexels-photo-262047.jpeg" -o "public\images\restaurant-interior.jpg"
echo Téléchargé: restaurant-interior.jpg

curl -L "https://images.unsplash.com/photo-1581299894007-aaa50297cf16" -o "public\images\chef-portrait.jpg"
echo Téléchargé: chef-portrait.jpg

curl -L "https://images.pexels.com/photos/361184/asparagus-steak-veal-steak-veal-veal-rack-361184.jpeg" -o "public\images\dish-foie-gras.jpg"
echo Téléchargé: dish-foie-gras.jpg

curl -L "https://images.pexels.com/photos/262047/pexels-photo-262047.jpeg" -o "public\images\dish-scallops.jpg"
echo Téléchargé: dish-scallops.jpg

curl -L "https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg" -o "public\images\dessert-chocolate.jpg"
echo Téléchargé: dessert-chocolate.jpg

curl -L "https://images.pexels.com/photos/262047/pexels-photo-262047.jpeg" -o "public\images\restaurant-bg.jpg"
echo Téléchargé: restaurant-bg.jpg

echo Téléchargement terminé !
pause
