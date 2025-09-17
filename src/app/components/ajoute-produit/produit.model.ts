export interface Produit {
    
    id: number;
    image: string ;
    cin: string ;
    
    nom: string | null;
    description: string | null;
    montant: number;
    pourcentage: number;
    dateDeDebut: string; // ou Date si vous préférez
    dateDeFin: string;   // ou Date si vous préférez
    viewCount?: number;
    createdByUserId: string;
}