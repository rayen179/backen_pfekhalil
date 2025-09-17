import { Component } from '@angular/core';
import { MatIconModule } from "@angular/material/icon";
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [MatIconModule, FormsModule, CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  isLoggedIn: boolean = false;
  Loginuser = '';
  LoginuserId = '';

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.isLoggedIn = !!localStorage.getItem('name');
    const nomUtilisateur = localStorage.getItem('name');
    this.Loginuser = nomUtilisateur ? nomUtilisateur : 'name';
    
    const currentUserString = localStorage.getItem('currentUser');
    if (currentUserString) {
      const currentUser = JSON.parse(currentUserString);
      this.LoginuserId = currentUser.id || currentUser.userId || currentUser.employeeId || '';
    } else {
      this.LoginuserId = '';
    }
  }

  navigateToExpert() {
    this.router.navigate(['/expert']);
  }

  navigateToCalcul() {
    this.router.navigate(['/calcul']);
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

  ValidationExpertComponent() {
    this.router.navigate(['/ValidationExpertComponent']);
  }

  MesProduits() {
    const currentUserString = localStorage.getItem('currentUser');
    
    if (currentUserString) {
      const currentUser = JSON.parse(currentUserString);
      const employeeId = currentUser.id || currentUser.userId || currentUser.employeeId;
      
      if (employeeId) {
        this.router.navigate(['/employe', employeeId, 'produits']);
      } else {
        // Fallback si l'ID n'est pas trouvé
        this.router.navigate(['/mes-produits']);
      }
    } else {
      // Rediriger vers login si non connecté
      this.router.navigate(['/login']);
    }
  }

  acceuil() {
    this.router.navigate(['/accueil']);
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
        localStorage.removeItem('currentUser'); // N'oubliez pas de supprimer currentUser aussi
        this.isLoggedIn = false;
        this.router.navigate(['/login']);
      }
    });
  }
}