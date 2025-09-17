import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MatIconModule } from "@angular/material/icon";
import Swal from 'sweetalert2';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from "../header/header.component";
import { FooterComponent } from "../footer/footer.component";

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [MatIconModule, FormsModule, CommonModule, HeaderComponent, FooterComponent],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  isLoggedIn: boolean = false;
  constructor( private router: Router) {}

  ngOnInit(): void {
  
    // Vérifie la présence d'un token dans le localStorage pour savoir si l'utilisateur est connecté
    this.isLoggedIn = !!localStorage.getItem('name');
  }
  produitaimer() {
    this.router.navigate(['/produitaimer']);
  }

  signup() {
    this.router.navigate(['/signup']);
  }
  login() {
    this.router.navigate(['/login']);
  }
  navigateToFAQ() {
    this.router.navigate(['/faq']);
  }

  Contact() {
    this.router.navigate(['/contact']);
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
        this.isLoggedIn = false;
        this.router.navigate(['/login']);
      }
    });
  }

}
