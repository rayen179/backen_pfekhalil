export interface Produit {
  id: number;
  image: string;
  nom: string;
  description: string;
  montant: number;
  pourcentage: number;
  dateDeDebut: string;
  dateDeFin: string;
}

export interface ProduitCreateDto {
  nom: string;
  description: string;
  montant: number;
  pourcentage: number;
  dateDeDebut: string;
  dateDeFin: string;
  imageFile: File;
} 