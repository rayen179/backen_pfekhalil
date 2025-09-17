import { Component } from '@angular/core';
import { MatIconModule } from "@angular/material/icon";

import { ProduitService } from '../ajoute-produit/produit.service';
import { Produit } from '../ajoute-produit/produit.model';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';

import { Router } from '@angular/router';
import { HeaderComponent } from "../header/header.component";


@Component({
  selector: 'app-ajoute-produit',
  standalone: true,
  imports: [CommonModule, FormsModule, MatIconModule, HeaderComponent],
  templateUrl: './ajoute-produit.component.html',
  styleUrl: './ajoute-produit.component.css'
})
export class AjouteProduitComponent {
  produits: Produit[] = [];
  produit: Produit = {
    id: 0,
    image: '',
    cin:'',
    
    nom: '',
    description: '',
    montant: 0,
    pourcentage: 0,
    dateDeDebut: new Date().toISOString(),
    dateDeFin: new Date().toISOString(),
    createdByUserId: ''
  };
  isEditing = false;
  selectedImageFile: File | null = null;
  selectedCinFile: File | null = null;
  selectedCertificatFile: File | null = null;

  constructor(private produitService: ProduitService, private router: Router) { }

  ngOnInit(): void {
    
      this.loadCurrentEmployeeId();
  }

  loadCurrentEmployeeId(): void {
    const currentUserString = localStorage.getItem('currentUser');
    if (currentUserString) {
      const currentUser = JSON.parse(currentUserString);
      if (currentUser.employeeId) {
        this.produit.createdByUserId = currentUser.employeeId.toString();
      }
    }
  }



  onImageFileSelected(event: any): void {
    this.selectedImageFile = event.target.files[0] as File;
  }

  onCinFileSelected(event: any): void {
    this.selectedCinFile = event.target.files[0] as File;
  }

  onCertificatFileSelected(event: any): void {
    this.selectedCertificatFile = event.target.files[0] as File;
  }

  onSubmit(form: NgForm): void {
    if (form.invalid) return;

    const formData = new FormData();
    formData.append('nom', this.produit.nom || '');

    formData.append('description', this.produit.description || '');
    formData.append('pourcentage', this.produit.pourcentage.toString());
    formData.append('montant', this.produit.montant.toString());
    formData.append('dateDeDebut', this.produit.dateDeDebut);
    formData.append('dateDeFin', this.produit.dateDeFin);
    formData.append('createdByUserId', this.produit.createdByUserId);
    
    if (this.selectedImageFile) {
      formData.append('imageFile', this.selectedImageFile);
    }
    if (this.selectedCinFile) {
      formData.append('cinFile', this.selectedCinFile);
    }
    if (this.selectedCertificatFile) {
      formData.append('CertificatdeproprieteFile', this.selectedCertificatFile);
    }

    if (this.isEditing) {
      this.produitService.updateProduit(this.produit.id, formData).subscribe(
        () => {
          Swal.fire({
            icon: 'success',
            title: 'Succès',
            text: 'Produit ajouté avec succès !'
          });
          
          this.resetForm();
          
          
        },
        error => {console.error('Erreur lors de la mise à jour du produit', error)
          Swal.fire({
            icon: 'error',
            title: 'Erreur',
            text: 'Échec de la modification du produit.'
          });
        });
    } else {
      this.produitService.createProduit(formData).subscribe(
        () => {
          Swal.fire({
            icon: 'success',
            title: 'Succès',
            text: 'Produit ajouté avec succès !'
          });
          this.resetForm();
          
          
        },
        error => {console.error('Erreur lors de la création du produit', error)
          
        }
      );
    }
  }

  

  
  

  resetForm(): void {
    this.produit = {
      id: 0,
      image: '',
      cin:'',
      
      nom: '',
      description: '',
      montant: 0,
      pourcentage: 0,
      dateDeDebut: new Date().toISOString(),
      dateDeFin: new Date().toISOString(),
      createdByUserId:'',

      
    };
    this.isEditing = false;
    this.selectedImageFile = null;
    this.selectedCinFile = null;
    this.selectedCertificatFile = null;
    // Récupérer à nouveau l'ID de l'employé connecté
    this.loadCurrentEmployeeId();
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
  acceuil() {
    this.router.navigate(['/accueil']);
  }

}
