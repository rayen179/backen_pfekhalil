// models/product.model.ts
export interface Produit {
  id: number;
  image: string;
  cin: string ;
  
  nom: string;
  description: string;
  montant: number;
  pourcentage: number;
  dateDeDebut: string;
  dateDeFin: string;
  createdByUserId: string;
  status: 'pending' | 'approved' | 'rejected';

   // Ajoutez ces champs pour le suivi des validations

}