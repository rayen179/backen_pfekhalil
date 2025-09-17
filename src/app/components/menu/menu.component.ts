import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [MatIconModule],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css'
})
export class MenuComponent {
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
          this.router.navigateByUrl('/menu');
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
    this.router.navigate(['/signup']);
  }

  navigateToFileList() {
    this.router.navigate(['/filelist']);
  }
  navigateToCalcul() {
    this.router.navigate(['/calcul']);
  }
  navigateToExpert() {
    this.router.navigate(['/expert']);
  }

    navigateToAnalyticsdashboard() {
    this.router.navigate(['/analyticsdashboard']);
  } 

  navigateToQuiz() {
    this.router.navigate(['/quiz']);
  }
  navigateToSecurity() {
    this.router.navigate(['/Security']);
  }
  navigateToLogin() {
    this.router.navigate(['/login']);
  }
  navigateToBonnePratique() {
    this.router.navigate(['/CodeAnalyser']);
  }
  navigateToFeedback() {
    this.router.navigate(['/feedback']);
  }
  navigateToChat() {
    this.router.navigate(['/join-room']);
  }
  navigateToGemini() {
    this.router.navigate(['/gemini']);
  }

}
