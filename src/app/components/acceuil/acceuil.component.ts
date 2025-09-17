import { Component, OnInit } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { ProduitService } from '../produit/produit.service';
import { Produit } from '../acceuil/produit.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AnalyticsService } from '../acceuil/analytics.service';
import { InvestissementService, InvestissementDto } from '../produit-details/investissement-service.service';
import Swal from 'sweetalert2';
import { HeaderComponent } from "../header/header.component";
import { FooterComponent } from "../footer/footer.component";
import { GeminiService } from "../../Gemini.service";

@Component({
  selector: 'app-acceuil',
  standalone: true,
  imports: [MatIconModule, FormsModule, CommonModule, HeaderComponent, FooterComponent],
  templateUrl: './acceuil.component.html',
  styleUrl: './acceuil.component.css'
})
export class AcceuilComponent implements OnInit {
  usageStats: any;
  searchTerm: string = '';
  produits: Produit[] = [];
  
  filteredProduits: Produit[] = [];
  produitViewStats: { [produitId: number]: number } = {};
  produitInvestorCounts: { [produitId: number]: number } = {};
  isLoggedIn: boolean = false; // <-- Ajoute cette ligne
  Loginuser = '';
  LoginuserId = '';
  isGeminiChatOpen: boolean = false;
  chatInput: string = '';
  chatHistory: any[] = [];
  
  private lastUserMessage: string = '';
  
  constructor(
    private analyticsService: AnalyticsService,
    private router: Router,
    private produitService: ProduitService,
    private investissementService: InvestissementService,
    private geminiService: GeminiService
  ) {}



  filterProducts(): void {
    if (!this.searchTerm) {
      this.filteredProduits = [...this.produits];
      return;
    }
    
    const term = this.searchTerm.toLowerCase();
    this.filteredProduits = this.produits.filter(produit => 
      produit.nom?.toLowerCase().includes(term) ||
      produit.description?.toLowerCase().includes(term) ||
      produit.montant.toString().includes(term)
    );
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.filteredProduits = [...this.produits];
  }

  // Modifiez votre ngOnInit pour initialiser filteredProduits
  ngOnInit(): void {
    this.usageStats = this.analyticsService.getUsageStats();
    this.loadProduits();
    this.isLoggedIn = !!localStorage.getItem('name');
    const nomUtilisateur = localStorage.getItem('name');
    this.Loginuser = nomUtilisateur ? nomUtilisateur : 'name';
    const currentUserString = localStorage.getItem('currentUser');
    if (currentUserString) {
      const currentUser = JSON.parse(currentUserString);
      this.LoginuserId = currentUser.employeeId;
    } else {
      this.LoginuserId = '';
    }
    
    // Initialiser filteredProduits avec tous les produits
    this.filteredProduits = [...this.produits];
    
    // ... le reste de votre code
     // Écouter les réponses du service Gemini
     this.geminiService.getMessageHistory().subscribe((res) => {
      if (!res) { return; }
      // Normaliser la réponse en message string
      const text = typeof res === 'string' ? res : (res.message ?? '');
      const trimmed = (text || '').trim();
      if (trimmed.length === 0) { return; }
      // Ignorer les échos du dernier message utilisateur
      if (this.lastUserMessage && trimmed === this.lastUserMessage) {
        return;
      }
      this.chatHistory.push({ text: trimmed, isUser: false });
      // Une fois qu'on a reçu un message IA différent, effacer le tracker
      this.lastUserMessage = '';
    });
  }

  // Modifiez loadProduits pour mettre à jour filteredProduits
  loadProduits(): void {
    this.produitService.getApprovedProducts().subscribe(
      data => {
        this.produits = data;
        this.filteredProduits = [...data]; // Initialiser filteredProduits
        this.refreshViewStats();
        this.loadInvestorCounts();
      },
      error => console.error('Erreur lors du chargement des produits', error)
    );
  }

  getProduitViewCount(produitId: number): number {
    return this.produitViewStats[produitId] || 0;
  }

  refreshViewStats(): void {
    this.produitViewStats = this.analyticsService.getProduitViewStats();
  }

  loadInvestorCounts(): void {
    this.investissementService.getAllInvestments().subscribe(
      (investments: InvestissementDto[]) => {
        const productIdToInvestorSet: { [produitId: number]: Set<number> } = {};
        investments.forEach(inv => {
          if (!productIdToInvestorSet[inv.produitId]) {
            productIdToInvestorSet[inv.produitId] = new Set<number>();
          }
          productIdToInvestorSet[inv.produitId].add(inv.employeeId);
        });
        const counts: { [produitId: number]: number } = {};
        Object.keys(productIdToInvestorSet).forEach(pid => {
          counts[+pid] = productIdToInvestorSet[+pid].size;
        });
        this.produitInvestorCounts = counts;
      },
      error => console.error('Erreur lors du chargement des investissements', error)
    );
  }

  getInvestorCount(produitId: number): number {
    return this.produitInvestorCounts[produitId] || 0;
  }

  navigateToExpert() {
    this.router.navigate(['/expert']);
  }

  navigateToCalcul() {
    this.router.navigate(['/calcul']);
  }
   // Cette fonction est appelée en cliquant sur le logo robot
   openGeminiChat(): void {
    this.isGeminiChatOpen = true;
  }

  // Cette fonction est appelée par le bouton de fermeture dans le chat
  closeGeminiChat(): void {
    this.isGeminiChatOpen = false;
  }

  async sendChatMessage(): Promise<void> {
    const trimmed = (this.chatInput || '').trim();
    if (!trimmed) { return; }

    // Ajouter le message utilisateur immédiatement
    this.chatHistory.push({ text: trimmed, isUser: true });
    this.lastUserMessage = trimmed;
    this.chatInput = '';

    // Envoyer au service Gemini
    await this.geminiService.generateText(trimmed);
    // La réponse arrivera via la subscription dans ngOnInit
  }
  
  // Votre fonction existante pour l'autre logo


  navigateToJoinRoom() {
    this.router.navigate(['/join-room']);
  }

  navigateToGemini() {
    this.router.navigate(['/gemini']);
  }

  navigateToFAQ() {
    this.router.navigate(['/faq']);
  }

  Contact() {
    this.router.navigate(['/contact']);
  }

  signup() {
    this.router.navigate(['/signup']);
  }

  login() {
    this.router.navigate(['/login']);
  }

  produitaimer() {
    this.router.navigate(['/produitaimer']);
  }

  produit() {
    this.router.navigate(['/produit/create']);
  }
  ajouteProduit() {
    this.router.navigate(['/ajouteProduit']);
  }
  profile() {
    this.router.navigate(['/profile']);
  }
  admin() {
    this.router.navigate(['/admin']);
  }
  openAddMoneyDialog() {
    this.router.navigate(['/AjouteDemandeComponent']);
  }

  goToProduitDetails(produit: Produit) {
    if ((produit as any).pourcentage == 100) {
      Swal.fire({
        icon: 'info',
        title: "Investissement complet",
        text: "Cet investissement a atteint 100% et n'est plus disponible.",
        confirmButtonText: 'OK'
      });
      return;
    }
    this.router.navigate(['/produit-details', produit.id]);
  }

  logout() {
    Swal.fire({
      title: 'Êtes-vous sûr de vouloir vous déconnecter ?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Oui, déconnexion',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem('name');
        this.isLoggedIn = false;
        this.router.navigate(['/login']);
      }
    });
  }
}
