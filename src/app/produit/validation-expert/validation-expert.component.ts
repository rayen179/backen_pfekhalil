// Fichier : validation-expert.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { MatIconModule } from '@angular/material/icon';
import Swal from 'sweetalert2';

import { ProduitService } from './produit.service';
import { Produit } from './produit.model';
import { SafePipe } from './safe.pipe';

@Component({
  selector: 'app-validation-expert',
  standalone: true,
  imports: [MatIconModule, FormsModule, CommonModule, SafePipe],
  templateUrl: './validation-expert.component.html',
  styleUrl: './validation-expert.component.css'
})
export class ValidationExpertComponent implements OnInit {
  produits: Produit[] = [];
  
  // --- AJOUT ---
  // Propriété pour stocker l'ID de l'utilisateur connecté
  currentUserId: string | null = null;

  // Propriétés pour le modal d'image
  showImageModal = false;
  modalImageSrc = '';
  modalImageAlt = '';
  
  // Propriétés pour le modal PDF
  showPdfModal = false;
  modalPdfSrc = '';
  modalPdfTitle = '';
  pdfLoading = false;
  pdfError = false;

  constructor(private productService: ProduitService, private router: Router) {}

  ngOnInit(): void {
    this.loadPendingProducts();
    // On détermine l'utilisateur connecté au chargement du composant
    this.setCurrentUserId();
  }

  // --- NOUVELLE MÉTHODE ---
  /**
   * Récupère l'ID de l'utilisateur directement depuis le localStorage.
   */
  setCurrentUserId(): void {
    // IMPORTANT : Adaptez la clé 'userId' à celle que vous utilisez réellement
    // pour stocker l'identifiant de l'utilisateur lors de la connexion.
    const userId = localStorage.getItem('userId');

    if (userId) {
      this.currentUserId = userId;
      console.log('Utilisateur connecté (ID lu depuis localStorage):', this.currentUserId);
    } else {
      console.warn('Aucun ID utilisateur trouvé dans le localStorage avec la clé "userId".');
      this.currentUserId = null;
    }
  }

  loadPendingProducts(): void {
    this.productService.getPendingProducts().subscribe({
      next: (products) => {
        this.produits = products;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des produits en attente', err);
      }
    });
  }

  // --- NOUVELLE MÉTHODE "DISPATCHER" ---
  /**
   * Cette méthode est appelée par le bouton "Accepter" et choisit quelle
   * logique d'approbation exécuter en fonction de l'ID de l'utilisateur.
   * @param id L'ID du produit à approuver
   */
  onApproveClick(id: number): void {
    if (this.currentUserId === '12') {
      // Si l'utilisateur a l'ID '12', on appelle la méthode privilégiée
      this.approveProductPrivileged(id);
    } else {
      // Sinon, on appelle la méthode standard
      this.approveProduct(id);
    }
  }

  /**
   * Logique d'approbation standard.
   */
  approveProduct(id: number): void {
    this.productService.approveProduct(id).subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: 'Succès',
          text: 'Produit accepté avec succès !'
        });
        this.loadPendingProducts(); // Recharger la liste
      },
      error: (err) => {
        console.error('Erreur lors de l\'approbation standard', err);
        Swal.fire('Erreur', `L'approbation a échoué.`, 'error');
      }
    });
  }

  // --- NOUVELLE MÉTHODE ---
  /**
   * Logique d'approbation réservée à l'utilisateur avec l'ID '12'.
   */
  approveProductPrivileged(id: number): void {
    this.productService.approveProductPrivileged(id).subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: 'Succès (Privilégié)',
          text: 'Produit accepté avec succès !'
        });
        this.loadPendingProducts(); // Recharger la liste
      },
      error: (err) => {
        console.error('Erreur lors de l\'approbation privilégiée', err);
        // Le backend renvoie 403 (Forbid) si l'utilisateur n'est pas le bon
        if (err.status === 403) {
            Swal.fire('Accès Interdit', 'Vous n\'êtes pas autorisé à effectuer cette action.', 'error');
        } else {
            Swal.fire('Erreur', `L'approbation a échoué.`, 'error');
        }
      }
    });
  }

  rejectProduct(id: number): void {
    this.productService.rejectProduct(id).subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: 'Succès',
          text: 'Produit rejeté avec succès !'
        });
        this.loadPendingProducts();
      },
      error: (err) => {
        console.error('Erreur lors du rejet', err);
        Swal.fire('Erreur', 'Le rejet du produit a échoué.', 'error');
      }
    });
  }

  // --- Méthodes pour les modals et la navigation (inchangées) ---

  openImageModal(imageSrc: string, imageAlt: string): void {
    this.modalImageSrc = imageSrc;
    this.modalImageAlt = imageAlt;
    this.showImageModal = true;
  }

  closeImageModal(): void {
    this.showImageModal = false;
  }

  openPdfModal(pdfSrc: string, pdfTitle: string): void {
    if (!pdfSrc || pdfSrc.trim() === '') {
      Swal.fire({ icon: 'error', title: 'Erreur', text: 'Le fichier PDF n\'est pas disponible.' });
      return;
    }
    this.modalPdfSrc = pdfSrc;
    this.modalPdfTitle = pdfTitle;
    this.showPdfModal = true;
    this.pdfLoading = true;
    this.pdfError = false;
  }

  closePdfModal(): void {
    this.showPdfModal = false;
  }

  onPdfLoad(): void {
    this.pdfLoading = false;
  }

  onPdfError(): void {
    this.pdfLoading = false;
    this.pdfError = true;
  }

  retryPdfLoad(): void {
    this.pdfLoading = true;
    this.pdfError = false;
    const iframe = document.querySelector('.pdf-iframe') as HTMLIFrameElement;
    if (iframe) {
      iframe.src = iframe.src;
    }
  }

  downloadPdf(pdfSrc: string, pdfTitle: string): void {
    const link = document.createElement('a');
    link.href = pdfSrc;
    link.download = pdfTitle + '.pdf';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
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

  menuadmin() {
    this.router.navigate(['/menuadmin']);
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
        // Pensez aussi à supprimer le token et l'ID utilisateur
        localStorage.removeItem('token');
        localStorage.removeItem('userId');
        this.router.navigate(['/login']);
      }
    });
  }
}