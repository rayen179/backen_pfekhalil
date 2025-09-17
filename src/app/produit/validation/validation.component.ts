// product-approval/product-approval.component.ts
import { Component, OnInit } from '@angular/core';
import { ProduitService } from '../validation/produit.service';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Produit } from './produit.model';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { SafePipe } from './safe.pipe';

@Component({
  selector: 'app-validation',
  standalone: true,
  imports: [MatIconModule, FormsModule, CommonModule, SafePipe],
  templateUrl: './validation.component.html',
  styleUrl: './validation.component.css'
})
export class ValidationComponent {
  produits: Produit[] = [];
  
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

  constructor(private productService: ProduitService,private router: Router) {}

  ngOnInit(): void {
    this.loadPendingProducts();
  }

  loadPendingProducts(): void {
    this.productService.getPendingProducts().subscribe({
      next: (products) => {
        this.produits = products;
      },
      error: (err) => {
        console.error('Erreur lors du chargement', err);
      }
    });
  }

  // Méthode pour ouvrir le modal d'image
  openImageModal(imageSrc: string, imageAlt: string): void {
    this.modalImageSrc = imageSrc;
    this.modalImageAlt = imageAlt;
    this.showImageModal = true;
  }

  // Méthode pour fermer le modal d'image
  closeImageModal(): void {
    this.showImageModal = false;
  }

  // Méthode pour ouvrir le modal PDF
  openPdfModal(pdfSrc: string, pdfTitle: string): void {
    // Vérifier si l'URL est valide
    if (!pdfSrc || pdfSrc.trim() === '') {
      Swal.fire({
        icon: 'error',
        title: 'Erreur',
        text: 'Le fichier PDF n\'est pas disponible.'
      });
      return;
    }

    this.modalPdfSrc = pdfSrc;
    this.modalPdfTitle = pdfTitle;
    this.showPdfModal = true;
    this.pdfLoading = true;
    this.pdfError = false;
  }

  // Méthode pour fermer le modal PDF
  closePdfModal(): void {
    this.showPdfModal = false;
    this.pdfLoading = false;
    this.pdfError = false;
  }

  // Méthode appelée quand le PDF se charge
  onPdfLoad(): void {
    this.pdfLoading = false;
    this.pdfError = false;
  }

  // Méthode appelée en cas d'erreur de chargement du PDF
  onPdfError(): void {
    this.pdfLoading = false;
    this.pdfError = true;
  }

  // Méthode pour réessayer le chargement du PDF
  retryPdfLoad(): void {
    this.pdfLoading = true;
    this.pdfError = false;
    // Forcer le rechargement de l'iframe
    const iframe = document.querySelector('.pdf-iframe') as HTMLIFrameElement;
    if (iframe) {
      iframe.src = iframe.src;
    }
  }

  // Méthode pour télécharger le PDF
  downloadPdf(pdfSrc: string, pdfTitle: string): void {
    const link = document.createElement('a');
    link.href = pdfSrc;
    link.download = pdfTitle + '.pdf';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  approveProduct(id: number): void {
    this.productService.approveProduct(id).subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: 'Succès',
          text: 'Produit ajouté avec succès !'
        });
        this.loadPendingProducts();
      },
      error: (err) => {
        console.error('Erreur lors de l\'approbation', err);
      }
    });
  }

  rejectProduct(id: number): void {
    this.productService.rejectProduct(id).subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: 'Succès',
          text: 'Produit ajouté avec succès !'
        });
        this.loadPendingProducts();
      },
      error: (err) => {
        console.error('Erreur lors du rejet', err);
      }
    });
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
        
        this.router.navigate(['/login']);
      }
    });
  }

}
