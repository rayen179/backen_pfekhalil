import { Component } from '@angular/core';

import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { HeaderComponent } from "../header/header.component";
@Component({
  selector: 'app-menuadmin',
  standalone: true,
  imports: [MatIconModule, HeaderComponent],
  templateUrl: './menuadmin.component.html',
  styleUrl: './menuadmin.component.css'
})
export class MenuadminComponent {

  constructor(private router: Router) {}
  Loginuser = '';
  //Methode deconnexion
  deconnexion(): void {
    const signOutLink: HTMLAnchorElement | null = document.querySelector('#signout');

    if (signOutLink) {
      signOutLink.addEventListener('click', (event: Event) => {
        event.preventDefault();

        // Afficher un message de confirmation
        const confirmation = confirm('Voulez-vous vraiment vous déconnecter ?');
        if (confirmation) {
          // Ajouter ici la logique de déconnexion, par exemple :
          console.log('Déconnexion en cours...');

          // Rediriger vers la page de connexion ou effectuer une requête de déconnexion
          this.router.navigateByUrl('/login');
        } else {
          this.router.navigateByUrl('/menuadmin');
          console.log('Déconnexion annulée.');

        }
      });
    }
  }

  ngOnInit(){
    this.deconnexion();
    const nomUtilisateur = localStorage.getItem('name');
    this.Loginuser = nomUtilisateur ? nomUtilisateur : 'name';
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }   



  navigateToFileUpload() {
    this.router.navigate(['/file']);  
  }
  navigateToListQuestion() {
    this.router.navigate(['/questionList']);
  }
  navigateToMenu() {
    this.router.navigate(['/accueil']);
  }
  navigateToListeReponse() {
    this.router.navigate(['/answer-list']);
  }
  navigateToEmployeeList() {
    this.router.navigate(['/employee-list']);
  }
  navigateToAnalyseFeedback() {
    this.router.navigate(['/analysefeedback']);
  }

  navigateToProduits() {
    this.router.navigate(['/produit']);
  }

  navigateToExpertsJuridiques() {
    this.router.navigate(['/expertjuridique']);
  }
  navigateToMenuAdmin() {
    this.router.navigate(['/menuadmin']);
  }
  navigateToValidation() {
    this.router.navigate(['/validation']);
  }
  DashboardInvestissement() {
    this.router.navigate(['/DashboardInvestissements']);
  }
  investissements() {
    this.router.navigate(['/investissements']);
  }
  demande() {
    this.router.navigate(['/demande']);
  }

}
