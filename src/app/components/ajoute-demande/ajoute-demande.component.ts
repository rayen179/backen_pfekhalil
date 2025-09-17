import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { DemandeService } from './demande.service';
import { Demande } from './demande';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { FooterComponent } from "../footer/footer.component";
import { HeaderComponent } from "../header/header.component";

@Component({
  selector: 'app-ajoute-demande',
  standalone: true,
  imports: [CommonModule, FormsModule, MatIconModule, FooterComponent, HeaderComponent],
  templateUrl: './ajoute-demande.component.html',
  styleUrl: './ajoute-demande.component.css'
})
export class AjouteDemandeComponent {
  demandes: Demande[] = [];
  demande: Demande = {
    id: 0,
    image: '',
    email:'',
    Name: '',
    montantDemander: 0,
  };
  isEditing = false;
  editingId: number | null = null;
  selectedFile: File | null = null;

  // Propriétés pour le modal d'image
  showImageModal = false;
  modalImageSrc = '';
  modalImageAlt = '';

  constructor(private demandeService: DemandeService, private router: Router) { }

  ngOnInit(): void {
    this.loadDemande();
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

  loadDemande(): void {
    this.demandeService.getDemande().subscribe(
      data => this.demandes = data,
      error => console.error('Erreur lors du chargement des demandes', error)
    );
  }

  onFileSelected(event: any): void {
    this.selectedFile = event.target.files[0] as File;
  }

  onSubmit(form: NgForm): void {
    if (form.invalid) return;

    const formData = new FormData();
    formData.append('name', this.demande.Name || '');
    formData.append('email', this.demande.email || '');
    formData.append('montantDemander', this.demande.montantDemander.toString());
   

    if (this.selectedFile) {
      formData.append('image', this.selectedFile);
    }

    if (this.isEditing) {
      this.demandeService.updateDemande(this.demande.id, formData).subscribe(
        () => {
          Swal.fire({
            icon: 'success',
            title: 'Succès',
            text: 'Demande modifiée avec succès !'
          });
          
          this.resetForm();
          this.loadDemande();
          
        },
        (error: any) => {
          console.error('Erreur lors de la mise à jour de la demande', error);
          Swal.fire({
            icon: 'error',
            title: 'Erreur',
            text: 'Échec de la modification de la demande.'
          });
        });
    } else {
      this.demandeService.createDemandes(formData).subscribe(
        () => {
          Swal.fire({
            icon: 'success',
            title: 'Succès',
            text: 'Demande ajoutée avec succès !'
          });
          this.resetForm();
          this.loadDemande();
          
        },
        (error: any) => {
          console.error('Erreur lors de la création de la demande', error);
        }
      );
    }
  }

  editDemande(id: number): void {
    const demande = this.demandes.find(d => d.id === id);
    if (demande) {
      this.demande = {
        id: demande.id,
        Name: demande.Name,
        email: demande.email,
        montantDemander: demande.montantDemander,
        image: demande.image
      };
      this.isEditing = true;
      this.editingId = id;
    }
  }

  deleteDemande(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette demande ?')) {
      this.demandeService.deleteDemandet(id).subscribe({
        next: () => {
          this.loadDemande();
        },
        error: (error: any) => {
          console.error('Erreur lors de la suppression:', error);
        }
      });
    }
  }

  resetForm(): void {
    this.demande = {
      id: 0,
      Name: '',
      email: '',
      montantDemander: 0,
      image: ''
    };
    this.isEditing = false;
    this.editingId = null;
  }

  navigateToMenuAdmin(): void {
    // Navigation vers le menu admin
    console.log('Navigation vers le menu admin');
  }

  logout(): void {
    // Logique de déconnexion
    console.log('Déconnexion');
  }

}
