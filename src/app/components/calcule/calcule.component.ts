import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { HeaderComponent } from "../header/header.component";
import { FooterComponent } from "../footer/footer.component";

interface TypeInvestissement {
  nom: string;
  taux: number;
}

@Component({
  selector: 'app-calcule',
  standalone: true,
  imports: [CommonModule, FormsModule, MatIconModule, RouterLink, HeaderComponent, FooterComponent],
  templateUrl: './calcule.component.html',
  styleUrls: ['./calcule.component.css']
})
export class CalculeComponent {
  constructor(private router: Router) {}
  navigateToLogin() {
    this.router.navigate(['/login']);
  }
  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
  montantInitial: number = 10000;
  versementMensuel: number = 1000;
  duree: number = 10;

  typesInvestissement: TypeInvestissement[] = [
    { nom: 'Immobilier', taux: 8 },
    { nom: 'Actions', taux: 10 },
    { nom: 'Obligations', taux: 4 },
    { nom: 'Crypto', taux: 15 },
    { nom: 'PEA', taux: 7 },
    { nom: 'Assurance-Vie', taux: 5 },
  ];
  typeSelectionne: TypeInvestissement = this.typesInvestissement[0];

  get totalVerse(): number {
    return this.montantInitial + this.versementMensuel * 12 * this.duree;
  }

  get capitalFinal(): number {
    // Formule d'intérêt composé avec versements réguliers
    const r = this.typeSelectionne.taux / 100 / 12;
    const n = this.duree * 12;
    const C0 = this.montantInitial;
    const PMT = this.versementMensuel;
    // Capitalisation du montant initial
    const capitalise = C0 * Math.pow(1 + r, n);
    // Capitalisation des versements mensuels
    const versements = PMT * ((Math.pow(1 + r, n) - 1) / r);
    return Math.round((capitalise + versements) * 100) / 100;
  }

  get plusValue(): number {
    return Math.round((this.capitalFinal - this.totalVerse) * 100) / 100;
  }

  get rendementTotal(): string {
    const rendement = ((this.capitalFinal - this.totalVerse) / this.totalVerse) * 100;
    return (rendement > 0 ? '+' : '') + Math.round(rendement) + '%';
  }

  selectType(type: TypeInvestissement) {
    this.typeSelectionne = type;
  }

  produitaimer() {
    this.router.navigate(['/produitaimer']);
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
}
