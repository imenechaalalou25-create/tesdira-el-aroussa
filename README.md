# Tesdira El Aroussa

Site vitrine et boutique de démonstration pour la vente et la location de tenues traditionnelles algériennes.

## Lancer le site
1. Décompressez le dossier.
2. Ouvrez `index.html` avec Chrome, Edge ou Firefox.
3. Pour une meilleure expérience de développement, ouvrez le dossier dans Visual Studio Code et lancez-le avec l'extension Live Server.

## Où remplacer les photos ?
Toutes les photos sont faciles à remplacer depuis le dossier `images`.

- `images/hero.jpg` : grande photo de la page d'accueil.
- `images/about.jpg` : photo de la section « À propos ».
- `images/products/fergani.jpg`
- `images/products/karakou.jpg`
- `images/products/caftan.jpg`
- `images/products/chaoui.jpg`
- `images/products/kabyle.jpg`
- `images/products/mansouria.jpg`
- `images/products/blouza.jpg`
- `images/products/gandoura.jpg`

Pour remplacer une photo, gardez le même nom et le même format `.jpg`, ou modifiez le chemin dans `js/products.js`.
Vous pouvez aussi ajouter vos images avec vos propres noms. Exemple :
`image: "images/products/ma-robe-fergani.jpg"`

## Catégories et modèles
La catégorie Blouza affiche 2 modèles et la catégorie Mansouria affiche 2 modèles. La catégorie Gandoura a été retirée.
Cliquez sur Fergani, Karakou, Caftan, Chaoui, Kabyle, Mansouria ou Blouza pour afficher uniquement les modèles de cette catégorie. La page descend automatiquement vers la collection.

Les photos des modèles sont des emplacements à personnaliser. Les noms de fichiers attendus sont :
- `images/products/fergani-1.jpg` à `fergani-5.jpg`
- `images/products/karakou-1.jpg` à `karakou-5.jpg`
- `images/products/caftan-1.jpg` à `caftan-5.jpg`
- `images/products/chaoui-1.jpg` à `chaoui-5.jpg`
- `images/products/kabyle-1.jpg` à `kabyle-5.jpg`
- `images/products/mansouria-1.jpg` à `mansouria-5.jpg`
- `images/products/blouza-1.jpg` à `blouza-5.jpg`

Ajoutez vos photos dans `images/products/` en gardant exactement ces noms pour remplacer les emplacements correspondants.

## Ajouter / modifier les produits
Ouvrez `js/products.js`. Chaque produit possède :
- `name` : nom
- `category` : catégorie
- `salePrice` : prix de vente en DA
- `rentPrice` : prix de location par jour en DA
- `mode` : `both`, `sale` ou `rent`
- `stock` : quantité
- `image` : chemin de la photo
- `description` : description

Vous pouvez également utiliser le bouton « Administration » en bas de page pour ajouter et supprimer des produits dans le navigateur.

## Important
Ceci est un prototype front-end pédagogique. Les données sont stockées dans le navigateur avec LocalStorage. Il ne contient pas encore de serveur, de base de données partagée, de vrai système de comptes, de paiement en ligne ni de réservation confirmée entre plusieurs clients. Pour une mise en production, il faudra ajouter un backend et une base de données.

### Image principale déjà intégrée
La photo d'ambiance de mariée est déjà installée dans `images/hero.png` et affichée dans la section d'accueil. Pour la remplacer par votre propre photo, gardez le nom `hero.png` et remplacez simplement ce fichier.


## Espace client (inspiré du site de référence)
Une carte de bienvenue avec nom et mot de passe a été ajoutée. Il s'agit d'une démonstration visuelle : aucune authentification réelle n'est effectuée et aucun mot de passe n'est sauvegardé. Pour une vraie connexion sécurisée, il faudra ajouter un serveur et une base de données.
