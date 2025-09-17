export interface Investissement {
  id: number;
  employeeId: number;
  produitId: number;
  montantInvesti: number;
  dateInvestissement: Date;
  nameEmployee?: string;
  nameProduit?: string;
  pourcentageDuProduit?: number;
  gainAjouteNet?: number | null;
  commissionAdmin?: number | null;
  commissionPromoteur?: number | null;
  montant?: number; // champ additionnel présent dans le DTO
  pourcentage?: number; // champ additionnel présent dans le DTO
}

export interface InvestissementCreate {
  employeeId: number;
  produitId: number;
  montantInvesti: number;
}

export interface DistribuerGains {
  produitId: number;
  montantVenteReelle: number;
}

export interface GainDistribue {
  employeeId: number;
  employeeName: string;
  montantInvesti: number;
  retourBrut: number;
  commissionAdmin: number;
  gainAjouteNet: number;
  nouveauSoldePoints: number;
}


