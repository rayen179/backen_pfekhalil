import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule]
})
export class ForgotPasswordComponent {
  email: string = '';
  message: string = '';
  isError: boolean = false;
  isLoading: boolean = false;
  emailError: string = '';
  resetLink: string = '';

  constructor(private authService: AuthService) { }

  onSubmit() {
    if (!this.email) {
      this.emailError = 'Veuillez saisir votre adresse e-mail';
      return;
    }

    this.isLoading = true;
    this.message = '';
    this.isError = false;
    this.emailError = '';
    this.resetLink = '';

    this.authService.forgotPassword(this.email).subscribe({
      next: (response) => {
        this.isLoading = false;
        this.isError = false;
        this.message = response.message;
        
        // Pour le test, affiche le lien. En production, supprimez ceci.
        if (response.link) {
          this.resetLink = response.link;
        }
      },
      error: (err) => {
        this.isLoading = false;
        this.isError = true;
        this.message = 'Une erreur est survenue. Veuillez réessayer.';
        console.error(err);
      }
    });
  }
}
