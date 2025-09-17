import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule, DatePipe } from '@angular/common';

// Imports Angular Material
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog'; // Pour la confirmation de suppression

// Services et modèles
import { InvestissementService } from '../../services/investissement.service';
import { GainDistribue, Investissement } from '../../interfaces/investissement.model';
import { HeaderComponent } from "../header/header.component";

@Component({
  selector: 'app-investissement',
  standalone: true,
  imports: [
    // Modules Angular
    CommonModule,
    ReactiveFormsModule,
    // Modules Angular Material
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatTableModule,
    MatIconModule,
    MatDialogModule,
    HeaderComponent
],
  templateUrl: './investissement.component.html',
  styleUrls: ['./investissement.component.scss'],
})
export class InvestissementComponent implements OnInit {
  // Injection des dépendances
  private investissementService = inject(InvestissementService);
  private fb = inject(FormBuilder);
  private platformId = inject(PLATFORM_ID);
  // private dialog = inject(MatDialog); // Optionnel, pour une boîte de dialogue de confirmation plus jolie

  // --- GESTION DE L'ÉTAT AVEC LES SIGNAUX ---

  // Données
  investissements = signal<Investissement[]>([]);
  distributionResults = signal<GainDistribue[] | null>(null);

  // États de l'UI
  loading = signal<boolean>(false);
  errorMessage = signal<string | null>(null);
  successMessage = signal<string | null>(null);
  connectionError = signal<boolean>(false);

  // État de la recherche
  filteredByEmployee = signal<boolean>(false);

  // --- FORMULAIRES REACTIFS ---
  createForm: FormGroup;
  searchForm: FormGroup;
  distribuerForm: FormGroup;

  // --- COLONNES DU TABLEAU (dynamiques) ---
  displayedColumns = computed(() => {
    const baseColumns = [
      'id',
      'nameEmployee',
      'nameProduit',
      'montantInvesti',
      'dateInvestissement',
    ];
    if (this.filteredByEmployee()) {
      // Ajoute des colonnes spécifiques si on filtre par employé
      return [...baseColumns, 'pourcentageDuProduit', 'gainAjouteNet', 'actions'];
    }
    return [...baseColumns, 'actions'];
  });


  constructor() {
    this.createForm = this.fb.group({
      employeeId: [null, [Validators.required, Validators.min(1)]],
      produitId: [null, [Validators.required, Validators.min(1)]],
      montantInvesti: [null, [Validators.required, Validators.min(1)]],
    });

    this.searchForm = this.fb.group({
      employeeId: [null, [Validators.required, Validators.min(1)]],
    });

    this.distribuerForm = this.fb.group({
      produitId: [null, [Validators.required, Validators.min(1)]],
      montantVenteReelle: [null, [Validators.required, Validators.min(1)]],
    });
  }

  ngOnInit(): void {
    // Évite les appels HTTP côté serveur (SSR) pour prévenir les timeouts
    if (isPlatformBrowser(this.platformId)) {
      this.loadAllInvestissements();
    }
  }

  // --- MÉTHODES DE CHARGEMENT DES DONNÉES ---

  loadAllInvestissements(): void {
    this._startLoading();
    this.investissementService.getAllInvestissementsWithDetails().subscribe({
      next: (data) => {
        this.investissements.set(data);
        this.filteredByEmployee.set(false); // Réinitialise l'état du filtre
        this._stopLoading();
      },
      error: (err) => this._handleError(err),
    });
  }
  
  retryConnection(): void {
      if (isPlatformBrowser(this.platformId)) {
        this.loadAllInvestissements();
      }
  }

  // --- MÉTHODES LIÉES AUX ACTIONS UTILISATEUR ---

  createInvestissement(): void {
    if (this.createForm.invalid) return;

    this._startLoading();
    this.investissementService.creerInvestissement(this.createForm.value).subscribe({
      next: (newInvestissement) => {
        this._setSuccessMessage('Investissement créé avec succès !');
        // Ajoute le nouvel élément à la liste sans tout recharger
        this.investissements.update(current => [newInvestissement, ...current]);
        this.createForm.reset();
        this._stopLoading();
      },
      error: (err) => this._handleError(err),
    });
  }

  searchByEmployee(): void {
    if (this.searchForm.invalid) return;

    const employeeId = this.searchForm.get('employeeId')?.value;
    this._startLoading();
    this.investissementService.getInvestissementsByEmployeeId(employeeId).subscribe({
      next: (data) => {
        this.investissements.set(data);
        this.filteredByEmployee.set(true); // Active le mode filtre
        this._stopLoading();
      },
      error: (err) => this._handleError(err),
    });
  }

  resetSearch(): void {
    this.searchForm.reset();
    this.loadAllInvestissements(); // Recharge la liste complète
  }

  distribuerGains(): void {
    if (this.distribuerForm.invalid) return;

    this._startLoading();
    this.investissementService.distribuerGains(this.distribuerForm.value).subscribe({
      next: (results) => {
        this.distributionResults.set(results);
        this._setSuccessMessage('Gains distribués avec succès.');
        this.distribuerForm.reset();
        this._stopLoading();
      },
      error: (err) => this._handleError(err),
    });
  }

  confirmAndDelete(id: number): void {
    // Utilisation de la confirmation native du navigateur pour la simplicité.
    // Pour un meilleur design, utilisez MatDialog.
    if (confirm('Êtes-vous sûr de vouloir supprimer cet investissement ?')) {
      this._startLoading();
      this.investissementService.deleteInvestissement(id).subscribe({
        next: () => {
          // Met à jour le signal en retirant l'élément supprimé
          this.investissements.update(invs => invs.filter(i => i.id !== id));
          this._setSuccessMessage('Investissement supprimé avec succès.');
          this._stopLoading();
        },
        error: (err) => this._handleError(err),
      });
    }
  }

  // --- MÉTHODES PRIVÉES (Helpers) ---

  private _startLoading(): void {
    this.loading.set(true);
    this._clearMessages();
  }

  private _stopLoading(): void {
    this.loading.set(false);
  }

  private _handleError(error: Error): void {
    this.errorMessage.set(error.message);
    if (error.message.toLowerCase().includes('erreur réseau')) {
        this.connectionError.set(true);
    }
    this._stopLoading();
  }
  
  private _setSuccessMessage(message: string): void {
      this.successMessage.set(message);
      setTimeout(() => this.successMessage.set(null), 4000); // Le message disparaît après 4s
  }
  
  private _clearMessages(): void {
    this.errorMessage.set(null);
    this.successMessage.set(null);
    this.connectionError.set(false);
  }
}