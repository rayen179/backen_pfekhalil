# Corrections des URLs des Services - Port 7004

## Résumé des Corrections

Toutes les URLs des services ont été corrigées pour pointer vers le port 7004 de l'API .NET Core.

## Fichiers Modifiés

### 1. `src/app/services/api-config.ts`
- **Avant**: `BASE_URL: 'https://localhost:7001'`
- **Après**: `BASE_URL: 'https://localhost:7004'`
- **Ajouts**: 
  - Configuration centralisée pour l'authentification (`AUTH.LOGIN`)
  - Configuration centralisée pour l'upload de fichiers (`FILE_UPLOAD`)

### 2. `src/app/services/auth.service.ts`
- **Avant**: URL relative `/api/employee/login`
- **Après**: Utilise `buildApiUrl(API_CONFIG.AUTH.LOGIN)`
- **Amélioration**: Utilise maintenant la configuration centralisée

### 3. `src/app/services/file-upload.service.ts`
- **Avant**: URL hardcodée `https://localhost:7004/api/FileUpload`
- **Après**: Utilise `buildApiUrl(API_CONFIG.FILE_UPLOAD.*)`
- **Amélioration**: Utilise maintenant la configuration centralisée

### 4. `src/app/http.service.ts`
- **Avant**: URL hardcodée `https://localhost:7004`
- **Après**: Utilise `buildApiUrl()` pour tous les endpoints
- **Amélioration**: Utilise maintenant la configuration centralisée

## Services Non Modifiés

### `src/app/services/fastapi.service.ts`
- **Raison**: Utilise le port 8000 pour un service Python/FastAPI différent
- **URL**: `http://localhost:8000`

### `src/app/Gemini.service.ts`
- **Raison**: Utilise l'API Google directement, pas votre API .NET Core
- **Fonctionnalité**: Service d'IA avec Google Generative AI

## Configuration Centralisée

Tous les services utilisent maintenant la configuration centralisée dans `api-config.ts` :

```typescript
export const API_CONFIG = {
  BASE_URL: 'https://localhost:7004',
  
  // Endpoints pour les produits
  PRODUITS: { ... },
  
  // Endpoints pour les experts juridiques
  EXPERTS_JURIDIQUES: { ... },
  
  // Endpoints pour l'authentification
  AUTH: {
    LOGIN: '/api/employee/login'
  },
  
  // Endpoints pour l'upload de fichiers
  FILE_UPLOAD: {
    BASE: '/api/FileUpload',
    UPLOAD: '/api/FileUpload/upload',
    BY_ID: (id: number) => `/api/FileUpload/${id}`
  }
};
```

## Avantages des Corrections

1. **Centralisation**: Toutes les URLs sont maintenant gérées dans un seul fichier
2. **Maintenance**: Facile de changer le port ou l'URL de base
3. **Cohérence**: Tous les services utilisent la même configuration
4. **Fiabilité**: Évite les erreurs de saisie d'URLs

## Vérification

Pour vérifier que tout fonctionne :

1. Démarrer l'API .NET Core sur le port 7004
2. Démarrer l'application Angular
3. Tester les fonctionnalités principales :
   - Connexion utilisateur
   - Gestion des produits
   - Gestion des experts juridiques
   - Upload de fichiers
   - Gestion des employés/questions/réponses

## Notes Importantes

- Le service FastAPI (port 8000) et Gemini (API Google) ne sont pas affectés
- Tous les composants utilisent les services corrigés via `HttpService` ou les services spécialisés
- La configuration d'environnement `environment.development.ts` utilise déjà le port 7004 