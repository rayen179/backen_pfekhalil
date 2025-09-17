export interface Produit {
    id: number;
    image: string ;
    nom: string | null;
    description: string | null;
    montant: number;
    pourcentage: number;
    dateDeDebut: string; // ou Date si vous préférez
    dateDeFin: string;   // ou Date si vous préférez
    createdByUserId: string;
    status: string; // Ajoutez cette propriété
  }