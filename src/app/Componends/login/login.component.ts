import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { HttpService } from '../../http.service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { CommonModule } from '@angular/common';
import { IEmployee } from '../interfaces/user';
import { RecaptchaModule } from 'ng-recaptcha';
import { MatIconModule } from '@angular/material/icon';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [MatIconModule,RecaptchaModule, RouterLink, CommonModule, MatInputModule, MatButtonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css', '/src/assets/css/style.css']
})
export class LoginComponent implements OnInit {
  showRecaptchaError = false;
  isSubmitting = false; // Add loading state


  constructor(

    private authService: HttpService,
    private formBuilder: FormBuilder,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  employeeForm = this.formBuilder.group({
    
    name: ['', [Validators.required]],
    type_utilisateur: [''],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
    nb_point: [],
    recaptcha: ['']
  });


  employeeId!: number;
  isEdit = false;

  ngOnInit() {
    // Clear all toastr messages on init


    this.employeeId = this.route.snapshot.params['id'];
    if (this.employeeId) {
      this.isEdit = true;
      this.authService.getEmployee(this.employeeId).subscribe((result) => {
        console.log(result);
        
        this.employeeForm.controls['email'].disable();
        localStorage.clear();
      });
    }
  }

  resolved(captchaResponse: string | null) {
    this.employeeForm.patchValue({
      recaptcha: captchaResponse
    });
    this.showRecaptchaError = false;
  }

  onSubmit() {
    // Clear previous messages

    this.showRecaptchaError = false;

    // Prevent multiple submissions
    if (this.isSubmitting) return;

    if (this.employeeForm.valid) {
      this.isSubmitting = true;

      const employee: IEmployee = {
        id: 0,
        name: this.employeeForm.value.name!,
        type_utilisateur: this.employeeForm.value.type_utilisateur!,
        email: this.employeeForm.value.email!,
        password: this.employeeForm.value.password!,
        nb_point: this.employeeForm.value.nb_point!,
      };

      this.authService.postLogin(employee).subscribe({
        next: (response) => {
          Swal.fire({
            icon: 'success',
            title: 'Succès',
            text: 'Inscrit avec succès !'
          });
          console.log('Login response:', response);
// Exemple après login réussi


          localStorage.setItem('userAuth', JSON.stringify(employee));
          localStorage.setItem('name', employee.name);
          
          
          localStorage.setItem('currentUser', JSON.stringify(response));
          
         

          this.router.navigate(['/accueil']).then(
            () => console.log('Navigation successful'),
            err => console.error('Navigation error', err)
          );
        },
        error: (error) => {
          console.error('Erreur de connexion:', error);
          this.isSubmitting = false;
          Swal.fire({
            icon: 'error',
            title: 'Erreur',
            text: 'Échec de la modification du produit.'
          });


        },
        complete: () => {
          this.isSubmitting = false;
        }
      });
    } else {
      if (!this.employeeForm.get('recaptcha')?.value) {
        this.showRecaptchaError = true;
      }

    }
  }


}
