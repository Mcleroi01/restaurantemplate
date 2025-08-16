# Créer le dossier d'images s'il n'existe pas
$imagesDir = Join-Path -Path $PSScriptRoot -ChildPath "..\public\images"
if (-not (Test-Path -Path $imagesDir)) {
    New-Item -ItemType Directory -Path $imagesDir -Force | Out-Null
}

# Liste des images à télécharger avec leurs URLs
$images = @(
    @{
        Url = 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg'
        Filename = 'hero-restaurant.jpg'
    },
    @{
        Url = 'https://images.pexels.com/photos/262047/pexels-photo-262047.jpeg'
        Filename = 'restaurant-interior.jpg'
    },
    @{
        Url = 'https://images.unsplash.com/photo-1581299894007-aaa50297cf16'
        Filename = 'chef-portrait.jpg'
    },
    @{
        Url = 'https://images.pexels.com/photos/361184/asparagus-steak-veal-steak-veal-veal-rack-361184.jpeg'
        Filename = 'dish-foie-gras.jpg'
    },
    @{
        Url = 'https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg'
        Filename = 'dessert-chocolate.jpg'
    },
    @{
        Url = 'https://images.pexels.com/photos/262047/pexels-photo-262047.jpeg'
        Filename = 'restaurant-bg.jpg'
    }
)

# Télécharger chaque image
foreach ($image in $images) {
    $outputPath = Join-Path -Path $imagesDir -ChildPath $image.Filename
    
    Write-Host "Téléchargement de $($image.Filename)..."
    try {
        Invoke-WebRequest -Uri $image.Url -OutFile $outputPath
        Write-Host "  ✓ Téléchargement réussi" -ForegroundColor Green
    }
    catch {
        Write-Host "  ✗ Erreur lors du téléchargement: $_" -ForegroundColor Red
    }
}

Write-Host "`nTéléchargement terminé !" -ForegroundColor Cyan
