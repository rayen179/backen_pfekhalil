export const API_CONFIG = {
  // URL de base de l'API backend
  BASE_URL: 'https://localhost:7004',
  
  // Endpoints pour les produits
  PRODUITS: {
    LIST: '/api/Produit',
    BY_ID: (id: number) => `/api/Produit/${id}`,
    CREATE: '/api/Produit',
    UPDATE: (id: number) => `/api/Produit/${id}`,
    DELETE: (id: number) => `/api/Produit/${id}`,
    UPLOAD_URL: '/uploads/'
  },
  
  // Endpoints pour les experts juridiques
  EXPERTS_JURIDIQUES: {
    LIST: '/api/expertJuridique',
    BY_ID: (id: number) => `/api/expertJuridique/${id}`,
    CREATE: '/api/expertJuridique',
    UPDATE: (id: number) => `/api/expertJuridique/${id}`,
    DELETE: (id: number) => `/api/expertJuridique/${id}`
  },

 
   // Endpoints pour l'authentification
  AUTH: {
    LOGIN: '/api/employee/login',
    FORGOT_PASSWORD: '/api/Auth/forgot-password',
    VERIFY_TOKEN: '/api/Auth/verify-token',
    RESET_PASSWORD: '/api/Auth/reset-password'
  },

  // Endpoints pour les demandes
  DEMANDES: {
    LIST: '/api/Demande',
    BY_ID: (id: number) => `/api/Demande/${id}`,
    CREATE: '/api/Demande',
    UPDATE: (id: number) => `/api/Demande/${id}`,
    DELETE: (id: number) => `/api/Demande/${id}`,
    UPLOAD_URL: '/uploads/'
  },

  // Endpoints pour les investissements
  INVESTISSEMENTS: {
    LIST: '/api/Investissement',
    DETAILS: '/api/Investissement/details',
    BY_EMPLOYEE: (employeeId: number) => `/api/Investissement/employee/${employeeId}`,
    CREATE: '/api/Investissement',
    DISTRIBUER_GAINS: '/api/Investissement/distribuer-gains',
    DELETE: (id: number) => `/api/Investissement/${id}`
  },

  // Endpoints pour l'upload de fichiers
  FILE_UPLOAD: {
    BASE: '/api/FileUpload',
    UPLOAD: '/api/FileUpload/upload',
    BY_ID: (id: number) => `/api/FileUpload/${id}`
  },
  
  // Configuration des timeouts
  TIMEOUT: 30000, // 30 secondes
  
  // Headers par défaut
  DEFAULT_HEADERS: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
};

// Fonction utilitaire pour construire les URLs complètes
export function buildApiUrl(endpoint: string): string {
  return `${API_CONFIG.BASE_URL}${endpoint}`;
}

// Fonction utilitaire pour construire les URLs d'images
export function buildImageUrl(imageName: string): string {
  return `${API_CONFIG.BASE_URL}${API_CONFIG.PRODUITS.UPLOAD_URL}${imageName}`;
} 