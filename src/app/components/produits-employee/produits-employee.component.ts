import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ProduitService } from './produit.service';
import { Produit } from '../acceuil/produit.model';
import { AuthService } from './auth.service';
import { HeaderComponent } from "../header/header.component";

@Component({
  selector: 'app-produits-employee',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent],
  templateUrl: './produits-employee.component.html',
  styleUrls: ['./produits-employee.component.css']
})
export class ProduitsEmployeeComponent implements OnInit {
  produits: Produit[] = [];
  isLoading: boolean = false;
  errorMessage: string = '';
  employeeId: string = '';
  hasProduits: boolean = false;

  readonly STATUS_APPROVED = 'approved';
  readonly STATUS_PENDING = 'pending';
  readonly STATUS_REJECTED = 'rejected';

  constructor(
    private produitService: ProduitService,
    private route: ActivatedRoute,
    private router: Router // Injectez ActivatedRoute
  ) {}
  
  ngOnInit() {
    // Écoutez les paramètres de la route
    this.route.paramMap.subscribe(params => {
      const employeeIdFromRoute = params.get('employeeId');
      
      if (employeeIdFromRoute) {
        this.employeeId = employeeIdFromRoute;
        this.loadProduitsByEmployee();
      } else {
        // Fallback si pas de paramètre (utilisation de l'ancienne méthode)
        this.loadEmployeeId();
        this.loadProduitsByEmployee();
      }
    });
  }

  // Gardez l'ancienne méthode comme fallback
  loadEmployeeId() {
    const user = localStorage.getItem('currentUser');
    if (user) {
      const userData = JSON.parse(user);
      this.employeeId = userData.id || userData.userId || userData.employeeId;
    }
    
    if (!this.employeeId) {
      this.employeeId = '123'; // Fallback pour les tests
    }
  }

  // Le reste du code reste inchangé...
  loadProduitsByEmployee() {
    if (!this.employeeId) {
      this.errorMessage = 'ID employé non trouvé';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.produitService.getProduitsByEmployeeId(this.employeeId).subscribe({
      next: (produits) => {
        this.produits = produits;
        this.hasProduits = produits.length > 0;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Erreur lors du chargement des produits';
        this.isLoading = false;
        console.error('Erreur:', error);
      }
    });
  }

  getStatusBadgeClass(status: string): string {
    switch (status?.toLowerCase()) {
      case this.STATUS_APPROVED: return 'badge-approved';
      case this.STATUS_PENDING: return 'badge-pending';
      case this.STATUS_REJECTED: return 'badge-rejected';
      default: return 'badge-default';
    }
  }

  getStatusText(status: string): string {
    switch (status?.toLowerCase()) {
      case this.STATUS_APPROVED: return 'Approuvé';
      case this.STATUS_PENDING: return 'En attente';
      case this.STATUS_REJECTED: return 'Rejeté';
      default: return status || 'Inconnu';
    }
  }

  // Méthodes pour les statistiques
  getApprovedCount(): number {
    return this.produits.filter(p => p.status === this.STATUS_APPROVED).length;
  }

  getPendingCount(): number {
    return this.produits.filter(p => p.status === this.STATUS_PENDING).length;
  }

  getRejectedCount(): number {
    return this.produits.filter(p => p.status === this.STATUS_REJECTED).length;
  }

  refreshProduits() {
    this.loadProduitsByEmployee();
  }

  ajouteProduit() {
    this.router.navigate(['/ajouteProduit']);
  }

}