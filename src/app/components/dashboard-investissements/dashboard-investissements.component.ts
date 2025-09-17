import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Chart, registerables } from 'chart.js';

import { InvestissementService, Investissement } from '../../services/investissement.service';
import { ProduitService } from '../produit/produit.service';
import { Produit } from '../produit/produit.model';
import { HeaderComponent } from "../header/header.component";
import { FooterComponent } from "../footer/footer.component";

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard-investissements',
  templateUrl: './dashboard-investissements.component.html',
  styleUrls: ['./dashboard-investissements.component.css'],
  standalone: true,
  imports: [CommonModule, HttpClientModule, HeaderComponent, FooterComponent]
})
export class DashboardInvestissementsComponent implements AfterViewInit {

  Produits: Produit[] = [];
  investissements: Investissement[] = [];
  recentInvestissements: Investissement[] = [];
  produitsMap: Map<number, Produit> = new Map(); // Map pour stocker les produits par ID

  // Propriétés calculées pour les statistiques
  get totalInvestissements(): number {
    return this.investissements.length;
  }

  get montantTotal(): number {
    return this.investissements.reduce((sum, inv) => sum + inv.montantInvesti, 0);
  }

  get nouveauxInvestisseurs(): number {
    const uniqueEmployees = new Set(this.investissements.map(inv => inv.employeeId));
    return uniqueEmployees.size;
  }

  get investissementMoyen(): number {
    return this.totalInvestissements > 0 ? this.montantTotal / this.totalInvestissements : 0;
  }

  constructor(
    private investissementService: InvestissementService,
    private produitService: ProduitService
  ) {}

  ngAfterViewInit(): void {
    this.setDefaultDates();
    this.loadProduits();
    this.loadInvestissements();
  }

  setDefaultDates() {
    const today = new Date();
    const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    (document.getElementById('start-date') as HTMLInputElement).valueAsDate = firstDayOfMonth;
    (document.getElementById('end-date') as HTMLInputElement).valueAsDate = today;
  }

  loadProduits() {
    this.produitService.getProduits().subscribe(
      (data: Produit[]) => {
        this.Produits = data;
        this.Produits.forEach(produit => {
          this.produitsMap.set(produit.id, produit);
        });
      },
      (err: any) => console.error(err)
    );
  }

  loadInvestissements() {
    this.investissementService.getAllInvestissementsWithDetails().subscribe(
      (data: Investissement[]) => {
        this.investissements = data;
        // Prendre les 5 derniers investissements pour le tableau
        this.recentInvestissements = data
          .sort((a, b) => new Date(b.dateInvestissement).getTime() - new Date(a.dateInvestissement).getTime())
          .slice(0, 5);
        this.initCharts();
      },
      (err: any) => console.error(err)
    );
  }

  initCharts() {
    // Utilise les données réelles pour construire les charts
    const months = ['Jan','Fév','Mar','Avr','Mai','Juin','Juil','Août','Sep','Oct','Nov','Déc'];
    const monthlyTotals = months.map((m, index) => {
      return this.investissements
        .filter(inv => {
          const date = new Date(inv.dateInvestissement);
          return date.getMonth() === index;
        })
        .reduce((sum, inv) => sum + inv.montantInvesti, 0);
    });

    // Chart Investissements
    const ctx1 = (document.getElementById('investmentChart') as HTMLCanvasElement).getContext('2d');
    if (ctx1) {
      new Chart(ctx1, {
        type: 'line',
        data: {
          labels: months,
          datasets: [{
            label: 'Montant des investissements (DT)',
            data: monthlyTotals,
            borderColor: 'rgba(59,130,246,1)',
            backgroundColor: 'rgba(59,130,246,0.05)',
            tension: 0.4,
            fill: true
          }]
        },
        options: { responsive: true, maintainAspectRatio: false }
      });
    }

    // Chart Répartition par type
    const types = ['Actions'];
    const typeTotals = types.map(type => {
      return this.investissements
        .filter(inv => inv.nameProduit === type)
        .reduce((sum, inv) => sum + inv.montantInvesti, 0);
    });

    const ctx2 = (document.getElementById('typeChart') as HTMLCanvasElement).getContext('2d');
    if (ctx2) {
      new Chart(ctx2, {
        type: 'doughnut',
        data: { labels: types, datasets: [{ data: typeTotals, backgroundColor: [
          'rgba(59,130,246,0.8)'
          
        ] }] },
        options: { responsive: true, maintainAspectRatio: false }
      });
    }
  }

  applyFilters() {
    const period = (document.getElementById('period-select') as HTMLSelectElement).value;
    const startDate = new Date((document.getElementById('start-date') as HTMLInputElement).value);
    const endDate = new Date((document.getElementById('end-date') as HTMLInputElement).value);

    const filtered = this.investissements.filter(inv => {
      const date = new Date(inv.dateInvestissement);
      return date >= startDate && date <= endDate;
    });

    console.log(`Filtres appliqués: ${period} de ${startDate.toLocaleDateString()} à ${endDate.toLocaleDateString()}`);
    // Ici tu peux recalculer les charts avec "filtered"
  }

  // Méthode pour formater la date
  formatDate(date: Date | string): string {
    const d = new Date(date);
    return d.toLocaleDateString('fr-FR');
  }

  // Méthode pour formater le montant
  formatAmount(amount: number): string {
    return `DT${amount.toLocaleString('fr-FR')}`;
  }

  // Méthode pour obtenir le statut basé sur le pourcentage du produit
  getStatus(investissement: Investissement): string {
    const produit = this.produitsMap.get(investissement.produitId);
    if (produit) {
      if (produit.pourcentage === 100) {
        return 'Complété';
      } else {
        return 'En cours';
      }
    }
    return 'Inconnu';
  }

  // Méthode pour obtenir le pourcentage du produit
  getProduitPourcentage(investissement: Investissement): number {
    const produit = this.produitsMap.get(investissement.produitId);
    if (produit) {
      return produit.pourcentage || 0;
    }
    return 0;
  }


}
