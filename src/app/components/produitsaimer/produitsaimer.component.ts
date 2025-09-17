import { Component, OnInit } from '@angular/core';
import { ProduitService } from '../produit/produit.service';
import { Produit } from '../produit/produit.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatIconModule } from "@angular/material/icon";
import Swal from 'sweetalert2';
import { HeaderComponent } from "../header/header.component";
import { FooterComponent } from "../footer/footer.component";

@Component({
  selector: 'app-produitsaimer',
  standalone: true,
  imports: [CommonModule, FormsModule, MatIconModule, HeaderComponent, FooterComponent],
  templateUrl: './produitsaimer.component.html',
  styleUrls: ['./produitsaimer.component.css']
})
export class ProduitsaimerComponent implements OnInit {
  produitsAimes: Produit[] = [];

  constructor(private produitService: ProduitService, private router: Router) {}

  ngOnInit(): void {
    const ids = JSON.parse(localStorage.getItem('produitsAimes') || '[]');
    if (ids.length > 0) {
      ids.forEach((id: number) => {
        this.produitService.getProduitByID(id).subscribe(
          (produit: Produit) => {
            this.produitsAimes.push(produit);
          },
          error => console.error('Erreur lors du chargement du produit', error)
        );
      });
    }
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
  produitaimer() {
    this.router.navigate(['/produitaimer']);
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
        
        this.router.navigate(['/login']);
      }
    });
  }
}
