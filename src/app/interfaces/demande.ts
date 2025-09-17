export interface Demande {
  id: number;
  name: string;
  email: string;
  image: string;
  montantDemander: number;
}

export interface DemandeCreateDto {
  name: string;
  email: string;
  montantDemander: number;
  imageFile: File;
} 