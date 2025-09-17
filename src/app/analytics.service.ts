import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AnalyticsService {
  private componentUsage = new BehaviorSubject<{component: string, timestamp: Date}[]>([]);

  constructor() {
    // Charger les données existantes depuis le localStorage au démarrage
    const savedData = localStorage.getItem('componentUsage');
    if (savedData) {
      const parsedData = JSON.parse(savedData).map((item: any) => ({
        component: item.component,
        timestamp: new Date(item.timestamp)
      }));
      this.componentUsage.next(parsedData);
    }
  }

  trackComponentUsage(componentName: string) {
    const newEntry = { component: componentName, timestamp: new Date() };
    const currentData = this.componentUsage.value;
    const updatedData = [...currentData, newEntry];

    this.componentUsage.next(updatedData);
    localStorage.setItem('componentUsage', JSON.stringify(updatedData));
  }

  getUsageData() {
    return this.componentUsage.value;
  }

  getUsageStats() {
    const data = this.getUsageData();
    return {
      total: data.length,
      codeAnalyzer: data.filter(d => d.component === 'CodeAnalyzerComponent').length,
      securityAnalyzer: data.filter(d => d.component === 'SecurityAnalyzerComponent').length,
      last7Days: this.getLastNDaysUsage(7)
    };
  }

  private getLastNDaysUsage(days: number) {
    const data = this.getUsageData();
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);

    return {
      codeAnalyzer: data.filter(d =>
        d.component === 'CodeAnalyzerComponent' &&
        new Date(d.timestamp) > cutoffDate
      ).length,
      securityAnalyzer: data.filter(d =>
        d.component === 'SecurityAnalyzerComponent' &&
        new Date(d.timestamp) > cutoffDate
      ).length
    };
  }
}
