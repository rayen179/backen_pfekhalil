# Intégration Backend-Frontend - Produits et Experts Juridiques

## Vue d'ensemble

Ce projet intègre un backend ASP.NET Core avec un frontend Angular pour gérer les produits et les experts juridiques.

## Structure du Projet

### Backend (ASP.NET Core)
- **Contrôleurs**: `ProduitController` et `expertJuridiqueController`
- **Modèles**: `Produit` et `expertJuridique`
- **Base de données**: Entity Framework Core avec migrations

### Frontend (Angular)
- **Services**: `ProduitService` et `ExpertJuridiqueService`
- **Composants**: 
  - `ProduitListComponent` - Liste des produits
  - `ProduitFormComponent` - Formulaire de création/édition de produits
  - `ExpertJuridiqueListComponent` - Liste des experts juridiques
  - `ExpertJuridiqueFormComponent` - Formulaire de création/édition d'experts

## Configuration

### Backend
1. Assurez-vous que votre API ASP.NET Core fonctionne sur `https://localhost:7001`
2. Vérifiez que CORS est configuré pour permettre les requêtes depuis le frontend
3. Assurez-vous que les migrations de base de données sont appliquées

### Frontend
1. Les services utilisent l'URL `https://localhost:7001` pour communiquer avec l'API
2. Les routes sont configurées dans `app.routes.ts`
3. Les composants sont accessibles via le menu admin

## Fonctionnalités

### Gestion des Produits
- **Liste des produits**: Affichage en grille avec images, prix, réductions
- **Création de produit**: Formulaire avec upload d'image
- **Modification de produit**: Édition des informations existantes
- **Suppression de produit**: Confirmation avant suppression

### Gestion des Experts Juridiques
- **Liste des experts**: Affichage en cartes avec informations détaillées
- **Création d'expert**: Formulaire complet avec validation
- **Modification d'expert**: Édition des informations
- **Suppression d'expert**: Confirmation avant suppression

## Routes Frontend

### Produits
- `/produits` - Liste des produits
- `/produit/create` - Créer un nouveau produit
- `/produit/edit/:id` - Modifier un produit existant

### Experts Juridiques
- `/experts-juridiques` - Liste des experts juridiques
- `/expert-juridique/create` - Créer un nouvel expert
- `/expert-juridique/edit/:id` - Modifier un expert existant

## API Endpoints

### Produits
- `GET /api/Produit` - Récupérer tous les produits
- `GET /api/Produit/{id}` - Récupérer un produit par ID
- `POST /api/Produit` - Créer un nouveau produit (avec image)
- `PUT /api/Produit/{id}` - Mettre à jour un produit
- `DELETE /api/Produit/{id}` - Supprimer un produit

### Experts Juridiques
- `GET /api/expertJuridique` - Récupérer tous les experts
- `GET /api/expertJuridique/{id}` - Récupérer un expert par ID
- `POST /api/expertJuridique` - Créer un nouvel expert
- `PUT /api/expertJuridique/{id}` - Mettre à jour un expert
- `DELETE /api/expertJuridique/{id}` - Supprimer un expert

## Validation des Données

### Produits
- Nom: requis, minimum 2 caractères
- Description: requise, minimum 10 caractères
- Montant: requis, positif
- Pourcentage: requis, entre 0 et 100
- Image: requise pour la création
- Dates: début doit être antérieur à la fin

### Experts Juridiques
- Nom: requis, minimum 2 caractères
- Spécialité: requise, minimum 3 caractères
- Expérience: requise, entre 0 et 50 ans
- Téléphone: requis, format 8-10 chiffres
- Email: requis, format email valide
- Mot de passe: requis, minimum 6 caractères
- Description: requise, minimum 20 caractères
- Points: requis, positif

## Utilisation

1. **Démarrer le backend**: Exécuter le projet ASP.NET Core
2. **Démarrer le frontend**: `ng serve` dans le dossier `front`
3. **Accéder au menu admin**: Connectez-vous et accédez au menu admin
4. **Gérer les produits**: Cliquez sur "Gestion des Produits"
5. **Gérer les experts**: Cliquez sur "Experts Juridiques"

## Fonctionnalités Avancées

- **Upload d'images**: Les images des produits sont stockées dans `wwwroot/uploads/`
- **Validation en temps réel**: Les formulaires valident les données en temps réel
- **Interface responsive**: Adaptation automatique aux différentes tailles d'écran
- **Gestion d'erreurs**: Messages d'erreur clairs et informatifs
- **Loading states**: Indicateurs de chargement pendant les opérations

## Sécurité

- Validation côté client et serveur
- Protection contre les injections SQL (Entity Framework)
- Validation des types de fichiers pour les images
- Gestion sécurisée des mots de passe

## Maintenance

- Les logs d'erreur sont affichés dans la console du navigateur
- Les erreurs API sont gérées gracieusement avec des messages utilisateur
- Les données sont validées avant envoi au serveur 