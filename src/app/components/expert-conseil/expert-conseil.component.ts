import { Component, OnInit } from '@angular/core';
import { ExpertJuridiqueService } from './expert-juridique.service';
import { ExpertJuridique } from '../expert-juridique/ExpertJuridique.model';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';
import { MatIconModule } from "@angular/material/icon";
import { Router } from '@angular/router';
import { HeaderComponent } from "../header/header.component";
import { FooterComponent } from "../footer/footer.component";

@Component({
  selector: 'app-expert-conseil',
  standalone: true,
  imports: [CommonModule, FormsModule, MatIconModule, HeaderComponent, FooterComponent],
  templateUrl: './expert-conseil.component.html',
  styleUrls: ['./expert-conseil.component.css']
})
export class ExpertConseilComponent {
  experts: ExpertJuridique[] = [];
  expert: ExpertJuridique = {
    id: 0,
    nom: '',
    specialite: '',
    nombre_experience: 0,
    telephone : 0,
    email: '',
    desciption: '',
    
  };
  isEditing = false;

  constructor(private expertService: ExpertJuridiqueService,private router: Router) { }

  ngOnInit(): void {
    this.loadExperts();
  }

  loadExperts(): void {
    this.expertService.getExperts().subscribe(
      data => this.experts = data,
      error => console.error('Erreur lors du chargement des experts', error)
    );
  }

  onSubmit(form: NgForm): void {
    if (form.invalid) return;

    const formData = new FormData();
    formData.append('nom', this.expert.nom || '');
    formData.append('specialité', this.expert.specialite || '');
    formData.append('nombre_experience', this.expert.nombre_experience.toString());
    formData.append('telephone', this.expert.telephone.toString());
    formData.append('email', this.expert.email|| '');
    formData.append('desciption', this.expert.desciption|| '');
    

    if (this.isEditing) {
      this.expertService.updateExperts(this.expert.id, this.expert).subscribe(
        () => {
          Swal.fire({
            icon: 'success',
            title: 'Succès',
            text: 'Produit ajouté avec succès !'
          });
          
          this.resetForm();
          this.loadExperts();
          
        },
        error => {console.error('Erreur lors de la mise à jour du produit', error)
          Swal.fire({
            icon: 'error',
            title: 'Erreur',
            text: 'Échec de la modification du produit.'
          });
        });
    } else {
      this.expertService.createExpert(this.expert).subscribe(
        () => {
          Swal.fire({
            icon: 'success',
            title: 'Succès',
            text: 'Produit ajouté avec succès !'
          });
          this.resetForm();
          this.loadExperts();
          
        },
        error => {console.error('Erreur lors de la création du produit', error)
          
        }
      );
    }
  }

  editExpert(id: number): void {
    this.expertService.getExpert(id).subscribe(
      data => {
        this.expert = { ...data };
        this.isEditing = true;
      },
      error => console.error('Erreur lors du chargement de l\'expert', error)
    );
  }

  deleteExpert(id: number): void {
    Swal.fire({
      title: 'Supprimer cet expert ?',
      text: 'Cette action est irréversible !',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Oui, supprimer !',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        this.expertService.deleteExperts(id).subscribe(
          () => {
            this.loadExperts();
            Swal.fire('Supprimé !', 'L\'expert a été supprimé.', 'success');
          },
          error => {
            console.error('Erreur lors de la suppression de l\'expert', error);
            Swal.fire('Erreur', 'Échec de la suppression.', 'error');
          }
        );    
      }
    });
  }

  resetForm(): void {
    this.expert = {
      id: 0,
      nom: '',
      specialite: '',
      nombre_experience: 0,
      telephone: 0,
      email: '',
      desciption: '',
      
    };
    this.isEditing = false;
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
  navigateToMenuAdmin() {
    this.router.navigate(['/menuadmin']);
  }
  

}
