import { Component, DoCheck, inject } from '@angular/core';
import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
}
from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { HttpService } from '../../http.service';

import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { CommonModule } from '@angular/common';
import { error } from 'console';
import { IEmployee } from '../interfaces/user';
import Swal from 'sweetalert2';
import { HeaderComponent } from "../../components/header/header.component";


@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [RouterLink, CommonModule, MatInputModule, MatButtonModule, FormsModule, ReactiveFormsModule, HeaderComponent],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css',
    '/src/assets/css/style.css', ],
})
export class signupComponent  {
  error=false;
  loading: boolean = false; // Ajoutez cette propriété

  formBuilder = inject(FormBuilder);
  httpService = inject(HttpService);
  router = inject(Router);
  route = inject(ActivatedRoute);


  //employer form
  employeeForm = this.formBuilder.group({
    type_utilisateur: ['',[Validators.pattern('^(invistiseur|promoteur)$')] ],
    name: ['', [Validators.required,Validators.pattern('^[a-zA-Z ]*$')]],//Seulement des lettres et espaces autorisés
    email: ['', [Validators.required,Validators.email ,Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$')]],//Validation standard d'email
    password: ['', [Validators.required,Validators.pattern('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)[a-zA-Z\\d]{8,}$')]],//Au moins 8 caractères// Au moins une majuscule// Au moins une minuscule Au moins un chiffre//Pas de caractères spéciaux (vous pouvez modifier si vous voulez les autoriser)//
    nb_point: [0, []],

  });
  getPasswordStrength(): string {
    const password = this.employeeForm.get('password')?.value || '';
    if (password.length === 0) return '';
    
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    
    if (strength < 2) return 'weak';
    if (strength < 4) return 'medium';
    return 'strong';
  }
  
  getPasswordStrengthLabel(): string {
    const strength = this.getPasswordStrength();
    switch (strength) {
      case 'weak': return 'Faible';
      case 'medium': return 'Moyenne';
      case 'strong': return 'Forte';
      default: return '';
    }
  }

    // Méthodes pour vérifier les conditions du mot de passe
    hasLowerCase(): boolean {
      const password = this.employeeForm.get('password')?.value;
      return password ? /[a-z]/.test(password) : false;
    }
  
    hasUpperCase(): boolean {
      const password = this.employeeForm.get('password')?.value;
      return password ? /[A-Z]/.test(password) : false;
    }
  
    hasNumber(): boolean {
      const password = this.employeeForm.get('password')?.value;
      return password ? /\d/.test(password) : false;
    }
  
    hasMinLength(): boolean {
      const password = this.employeeForm.get('password')?.value;
      return password ? password.length >= 8 : false;
    }
  employeeId!: number;
  isEdit = false;
  ngOnInit() {
    this.employeeId = this.route.snapshot.params['id'];
    if (this.employeeId) {
      this.isEdit = true;
      this.httpService.getEmployee(this.employeeId).subscribe((result) => {
        console.log(result);
        this.employeeForm.patchValue(result);
        this.employeeForm.controls.email.disable();
        localStorage.clear()
      });
    }
  }
  onSubmit() {
    console.log(this.employeeForm.value);
    const employee: IEmployee = {
      id: 0,
      type_utilisateur: this.employeeForm.value.type_utilisateur!,
      name: this.employeeForm.value.name!,
      email: this.employeeForm.value.email!,
      password: this.employeeForm.value.password!,
      nb_point: this.employeeForm.value.nb_point!,


    };

    if (this.employeeForm.valid) {
      this.loading = true; // Activez le loading lors de la soumission
      this.httpService.createEmployee(employee).subscribe(
        () => {
          Swal.fire({
            icon: 'success',
            title: 'Succès',
            text: 'Inscrit avec succès !'
          });
          console.log('success');
          this.loading = false; // Désactivez le loading après la réponse


          // Uncomment the line below if you want to show a success message

        },
        (error)=>{
            console.log(error)
            this.error=true;
        }


      );
    }
  }



  }
