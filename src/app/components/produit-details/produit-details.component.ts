import { Component, OnInit } from '@angular/core';
import { ProduitService } from './produit.service';
import { Produit } from '../produit/produit.model';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';
import { ActivatedRoute, Router } from '@angular/router';
import { AnalyticsService } from '../acceuil/analytics.service';
import { MatIconModule } from "@angular/material/icon";
import { IEmployee } from '../../Componends/interfaces/user';
import { InvestissementCreateDto, InvestissementService } from './investissement-service.service';
import { HeaderComponent } from "../header/header.component";

interface Commentaire {
  id: number;
  utilisateur: string;
  date: Date;
  texte: string;
}

interface Participant {
  id: number;
  nom: string;
  avatar: string;
}
@Component({
  selector: 'app-produit-details',
  standalone: true,
  imports: [CommonModule, FormsModule, MatIconModule, HeaderComponent],
  templateUrl: './produit-details.component.html',
  styleUrl: './produit-details.component.css'
})
export class ProduitDetailsComponent implements OnInit {
  produit: Produit | undefined;
  isAime: boolean = false;
  isLoggedIn: boolean = false;
  showInvestmentModal: boolean = false;
  userBalance: number = 0; // Solde de l'utilisateur
  investmentAmount: number = 0;
  employee: IEmployee | undefined;
  Loginuser = '';
  LoginuserId = '';
  minInvestment: number = 20;

  constructor(
    private route: ActivatedRoute,
    private produitService: ProduitService,
    private analyticsService: AnalyticsService,
    private router: Router,
    private investissementService: InvestissementService
  ) {}

  ngOnInit(): void {
    this.loadEmployeeData();

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.produitService.getProduitByID(+id).subscribe(
        data => {
          this.produit = data;
          this.analyticsService.trackProduitView(data.id);
          this.isAime = this.checkIfAime(data.id);
          this.investmentAmount = data.montant;
          if (this.investmentAmount < this.minInvestment) {
            this.investmentAmount = this.minInvestment;
          }
        },
        error => console.error('Erreur lors du chargement du produit', error)
      );
    }
  }

  loadEmployeeData() {
    const currentUserString = localStorage.getItem('currentUser');
    if (currentUserString) {
      const currentUser = JSON.parse(currentUserString);
      this.LoginuserId = currentUser.employeeId;
    } else {
      this.LoginuserId = '';
    }
    
    const nomUtilisateur = localStorage.getItem('employeeId');
    this.Loginuser = nomUtilisateur ? nomUtilisateur : 'employeeId';
  
    if (this.LoginuserId !== null) {
      const employeeId = parseInt(this.LoginuserId, 10);
      this.produitService.getEmployee(employeeId).subscribe(
        (employee: IEmployee) => {
          this.employee = employee;
          this.userBalance = employee.nb_point || 0;
        },
        (error: any) => {
          console.error('Erreur lors du chargement des données employé', error);
          this.userBalance = 0;
        }
      );
    } else {
      console.error('Aucun ID employé trouvé dans le localStorage.');
      this.userBalance = 0;
    }
  }
  
  openInvestmentModal() {
    this.showInvestmentModal = true;
    if (this.produit) {
      this.investmentAmount = Math.max(this.minInvestment, this.produit.montant);
    }
  }

  closeModal(event: Event) {
    if (event.target === event.currentTarget) {
      this.showInvestmentModal = false;
    }
  }

  incrementAmount() {
    if (!this.produit) return;
    this.investmentAmount = Math.min(this.userBalance, this.investmentAmount + 1000);
  }

  decrementAmount() {
    if (!this.produit) return;
    this.investmentAmount = Math.max(this.minInvestment, this.investmentAmount - 1000);
  }

  canInvest(): boolean {
    return !!this.produit && 
           this.investmentAmount >= this.minInvestment && 
           this.investmentAmount <= this.userBalance;
  }

  confirmInvestment() {
    if (!this.canInvest() || !this.produit || !this.employee) return;

    const investmentData: InvestissementCreateDto = {
      employeeId: this.employee.id,
      produitId: this.produit.id,
      montantInvesti: this.investmentAmount
    };

    this.investissementService.createInvestment(investmentData).subscribe({
      next: (response) => {
        console.log('Investissement confirmé !', response);
        this.userBalance -= this.investmentAmount;
        if (this.employee) {
          this.employee.nb_point = this.userBalance;
        }
        Swal.fire({
          icon: 'success',
          title: 'Investissement confirmé !',
          text: `Vous avez investi ${this.investmentAmount}€ dans ${this.produit!.nom}`,
          confirmButtonText: 'OK'
        });
        this.showInvestmentModal = false;
      },
      error: (error) => {
        console.error('Erreur lors de l\'investissement:', error);
        const errorMessage = error.error || 'Une erreur est survenue lors de la confirmation de l\'investissement.';
        Swal.fire({
          icon: 'error',
          title: 'Échec de l\'investissement',
          text: errorMessage,
          confirmButtonText: 'OK'
        });
      }
    });
  }

  aimerProduit() {
    if (!this.produit) return;
    let produitsAimes = JSON.parse(localStorage.getItem('produitsAimes') || '[]');
    if (!produitsAimes.includes(this.produit.id)) {
      produitsAimes.push(this.produit.id);
      localStorage.setItem('produitsAimes', JSON.stringify(produitsAimes));
      this.isAime = true;
      Swal.fire({
        icon: 'success',
        title: 'Succès',
        text: 'Produit Bien enregistrer !'
      });
    }
  }

  retirerAime() {
    if (!this.produit) return;
    let produitsAimes = JSON.parse(localStorage.getItem('produitsAimes') || '[]');
    produitsAimes = produitsAimes.filter((id: number) => id !== this.produit!.id);
    localStorage.setItem('produitsAimes', JSON.stringify(produitsAimes));
    this.isAime = false;
  }

  checkIfAime(id: number): boolean {
    let produitsAimes = JSON.parse(localStorage.getItem('produitsAimes') || '[]');
    return produitsAimes.includes(id);
  }

  navigateToFAQ() {
    this.router.navigate(['/faq']);
  }

  Contact() {
    this.router.navigate(['/contact']);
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
  
  acceuil() {
    this.router.navigate(['/accueil']);
  }
  
  produitaimer() {
    this.router.navigate(['/produitaimer']);
  }

  calcule() {
    this.router.navigate(['/calcul']);
  }
}