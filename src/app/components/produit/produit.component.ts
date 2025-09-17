import { Component, OnInit } from '@angular/core';
import { ProduitService } from '../produit/produit.service';
import { Produit } from '../produit/produit.model';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';
import { MatIconModule } from "@angular/material/icon";
import { Router } from '@angular/router';



@Component({
  selector: 'app-produit',
  standalone: true,
  imports: [CommonModule, FormsModule, MatIconModule],
  templateUrl: './produit.component.html',
  styleUrls: ['./produit.component.css']
})
export class ProduitComponent implements OnInit {
  produits: Produit[] = [];
  produit: Produit = {
    id: 0,
    image: '',
    nom: '',
    description: '',
    montant: 0,
    pourcentage: 0,
    dateDeDebut: new Date().toISOString(),
    dateDeFin: new Date().toISOString(),
    createdByUserId: ''
  };
  isEditing = false;
  selectedFile: File | null = null;

  constructor(private produitService: ProduitService, private router: Router) { }

  ngOnInit(): void {
    this.loadProduits();
  }

  loadProduits(): void {
    this.produitService.getApprovedProducts().subscribe(
      data => this.produits = data,
      error => console.error('Erreur lors du chargement des produits', error)
    );
  }

  onFileSelected(event: any): void {
    this.selectedFile = event.target.files[0] as File;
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

    if (this.selectedFile) {
      formData.append('imageFile', this.selectedFile);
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
          this.loadProduits();
          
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
          this.loadProduits();
          
        },
        error => {console.error('Erreur lors de la création du produit', error)
          
        }
      );
    }
  }

  editProduit(id: number): void {
    this.produitService.getProduitByID(id).subscribe(
      data => {
        this.produit = { ...data };
        this.isEditing = true;
      },
      error => console.error('Erreur lors du chargement du produit', error)
    );
  }

  deleteProduit(id: number): void {
    Swal.fire({
      title: 'Supprimer ce produit ?',
      text: 'Cette action est irréversible !',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Oui, supprimer !',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        this.produitService.deleteProduit(id).subscribe(
          () => {
            this.loadProduits();
            Swal.fire('Supprimé !', 'Le produit a été supprimé.', 'success');
          },
          error => {
            console.error('Erreur lors de la suppression du produit', error);
            Swal.fire('Erreur', 'Échec de la suppression.', 'error');
          }
        );
      }
    });
  }
  

  resetForm(): void {
    this.produit = {
      id: 0,
      image: '',
      nom: '',
      description: '',
      montant: 0,
      pourcentage: 0,
      dateDeDebut: new Date().toISOString(),
      dateDeFin: new Date().toISOString(),
      createdByUserId :''
    };
    this.isEditing = false;
    this.selectedFile = null;
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
  navigateToMenuAdmin() {
    this.router.navigate(['/menuadmin']);
  }
}