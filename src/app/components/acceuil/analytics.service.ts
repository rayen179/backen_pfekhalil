import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AnalyticsService {
  private componentUsage = new BehaviorSubject<{component: string, timestamp: Date, produitId?: number}[]>([]);

  constructor() {
    // Charger les données existantes depuis le localStorage au démarrage
    const savedData = localStorage.getItem('componentUsage');
    if (savedData) {
      const parsedData = JSON.parse(savedData).map((item: any) => ({
        component: item.component,
        timestamp: new Date(item.timestamp),
        produitId: item.produitId
      }));
      this.componentUsage.next(parsedData);
    }
  }

  trackComponentUsage(componentName: string, produitId?: number) {
    const newEntry = { component: componentName, timestamp: new Date(), produitId };
    const currentData = this.componentUsage.value;
    const updatedData = [...currentData, newEntry];

    this.componentUsage.next(updatedData);
    localStorage.setItem('componentUsage', JSON.stringify(updatedData));
  }

  // Méthode spécifique pour tracker les vues de produits
  trackProduitView(produitId: number) {
    this.trackComponentUsage('produit-view', produitId);
  }

  getUsageData() {
    return this.componentUsage.value;
  }

  // Obtenir le nombre de vues pour un produit spécifique
  getProduitViewCount(produitId: number): number {
    const data = this.getUsageData();
    return data.filter(d => d.component === 'produit-view' && d.produitId === produitId).length;
  }

  // Obtenir les statistiques de vues pour tous les produits
  getProduitViewStats(): { [produitId: number]: number } {
    const data = this.getUsageData();
    const viewStats: { [produitId: number]: number } = {};
    
    data.forEach(item => {
      if (item.component === 'produit-view' && item.produitId) {
        viewStats[item.produitId] = (viewStats[item.produitId] || 0) + 1;
      }
    });
    
    return viewStats;
  }

  getUsageStats() {
    const data = this.getUsageData();
    return {
      total: data.length,
      produitid: data.filter(d => d.component === 'produit-details/:id').length,
      last7Days: this.getLastNDaysUsage(7)
    };
  }

  private getLastNDaysUsage(days: number) {
    const data = this.getUsageData();
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);

    return {
      produitid: data.filter(d =>
        d.component === 'produit-details/:id' &&
        new Date(d.timestamp) > cutoffDate
      ).length      
    };
  }
}
