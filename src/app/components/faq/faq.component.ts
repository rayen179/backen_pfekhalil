import { Component } from '@angular/core';
import { MatExpansionModule } from '@angular/material/expansion';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { HeaderComponent } from "../header/header.component";
import { FooterComponent } from "../footer/footer.component";

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule, MatExpansionModule, RouterLink, HeaderComponent, FooterComponent],
  templateUrl: './faq.component.html',
  styleUrl: './faq.component.css'
})
export class FAQComponent {
  constructor(private router: Router) {}

  faqList = [
    { question: "Investi Tounsi : C'est Quoi ?", answer: "Investi Tounsi est une plateforme d'investissement..." },
    { question: "Comment Ça Marche Investi Tounsi ?", answer: "Vous créez un compte, choisissez un placement..." },
    { question: "Qui Peut Utiliser Investi Tounsi ?", answer: "Toute personne majeure souhaitant investir..." },
    { question: "Pour Investir, Est-Il Nécessaire De S'inscrire Sur Investi Tounsi ?", answer: "Oui, l'inscription est requise pour investir." },
    { question: "Comment Personnaliser Mon Portefeuille ?", answer: "Vous pouvez personnaliser votre portefeuille depuis votre espace personnel." },
    { question: "Que Signifie La Durée De Mon Investissement ?", answer: "C'est la période pendant laquelle votre argent est investi." },
    { question: "Le Montant Suggéré Correspond À Quoi ?", answer: "C'est un montant recommandé selon votre profil d'investisseur." },
    { question: "C'est Quoi La Sécurité Et Les Garanties ?", answer: "Vos investissements sont protégés par des mesures de sécurité avancées." },
    { question: "Comment Inviter Des Amis À Investir ?", answer: "Utilisez la fonction d'invitation dans votre espace personnel." },
    { question: "Comment Récupérer Mes Gains Et Mes Investissements ?", answer: "Vous pouvez retirer vos gains à tout moment depuis votre compte." }
  ];

  navigateToFAQ() {
    this.router.navigate(['/FAQ']);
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
  acceuil() {
    this.router.navigate(['/accueil']);
  }
}
