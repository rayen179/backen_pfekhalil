import { Component, OnInit, OnDestroy } from '@angular/core';
import { AnalyticsService } from '../../analytics.service';
import Chart from 'chart.js/auto';
import { RouterModule } from '@angular/router';
import { inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
@Component({
  selector: 'app-analytics-dashboard',
  standalone: true,
  imports: [MatIconModule,RouterModule],
  templateUrl: './analytics-dashboard.component.html',
  styleUrls: ['./analytics-dashboard.component.css']
})
export class AnalyticsDashboardComponent implements OnInit, OnDestroy {
  usageStats: any;
  private chart: any;
  private timeChart: any;
  router = inject(Router);
  constructor(private analyticsService: AnalyticsService) {}

  ngOnInit() {
    this.usageStats = this.analyticsService.getUsageStats();
    this.createUsageChart();
    this.createTimeChart();
  }

  ngOnDestroy() {
    if (this.chart) {
      this.chart.destroy();
    }
    if (this.timeChart) {
      this.timeChart.destroy();
    }
  }

  private createUsageChart() {
    const ctx = document.getElementById('usageChart') as HTMLCanvasElement;

    this.chart = new Chart(ctx, {
      type: 'pie',
      data: {
        labels: ['Code Analyzer', 'Security Analyzer'],
        datasets: [{
          data: [this.usageStats.codeAnalyzer, this.usageStats.securityAnalyzer],
          backgroundColor: [
            'rgba(54, 162, 235, 0.7)',
            'rgba(255, 99, 132, 0.7)'
          ],
          borderColor: [
            'rgba(54, 162, 235, 1)',
            'rgba(255, 99, 132, 1)'
          ],
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        plugins: {
          title: {
            display: true,
            text: 'Répartition d\'utilisation des composants'
          },
          legend: {
            position: 'bottom'
          }
        }
      }
    });
  }

  private createTimeChart() {
    const ctx = document.getElementById('timeChart') as HTMLCanvasElement;

    this.timeChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Total', '7 derniers jours'],
        datasets: [
          {
            label: 'Code Analyzer',
            data: [this.usageStats.codeAnalyzer, this.usageStats.last7Days.codeAnalyzer],
            backgroundColor: 'rgba(54, 162, 235, 0.7)',
            borderColor: 'rgba(54, 162, 235, 1)',
            borderWidth: 1
          },
          {
            label: 'Security Analyzer',
            data: [this.usageStats.securityAnalyzer, this.usageStats.last7Days.securityAnalyzer],
            backgroundColor: 'rgba(255, 99, 132, 0.7)',
            borderColor: 'rgba(255, 99, 132, 1)',
            borderWidth: 1
          }
        ]
      },
      options: {
        responsive: true,
        plugins: {
          title: {
            display: true,
            text: 'Utilisation dans le temps'
          },
          legend: {
            position: 'bottom'
          }
        },
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    });
  }
  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }

  navigateToMenu() {
    this.router.navigate(['/menu']);
  }

}
