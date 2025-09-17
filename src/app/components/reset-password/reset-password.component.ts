import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule]
})
export class ResetPasswordComponent implements OnInit, OnDestroy {
  token: string = '';
  password: string = '';
  confirmPassword: string = '';
  message: string = '';
  isError: boolean = false;
  isLoading: boolean = false;
  passwordError: string = '';
  confirmPasswordError: string = '';
  showPassword: boolean = false;
  showConfirmPassword: boolean = false;
  countdown: number = 3;
  private countdownSubscription?: Subscription;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    this.token = this.route.snapshot.paramMap.get('token') || '';
    if (!this.token) {
      this.isError = true;
      this.message = "Token manquant ou invalide.";
    } else {
      // Valider le token avant d'afficher le formulaire
      this.validateToken();
    }
  }

  private validateToken(): void {
    this.isLoading = true;
    this.message = "Validation du lien en cours...";
    
    this.authService.verifyToken(this.token).subscribe({
      next: (response) => {
        this.isLoading = false;
        this.isError = false;
        this.message = '';
        // Le token est valide, le formulaire sera affiché
      },
      error: (err) => {
        this.isLoading = false;
        this.isError = true;
        this.message = err.error?.message || "Lien invalide ou expiré. Veuillez refaire une demande.";
        console.error(err);
      }
    });
  }

  ngOnDestroy(): void {
    if (this.countdownSubscription) {
      this.countdownSubscription.unsubscribe();
    }
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPasswordVisibility(): void {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  passwordsMatch(): boolean {
    return this.password === this.confirmPassword && this.password.length >= 8;
  }

  validateForm(): boolean {
    this.passwordError = '';
    this.confirmPasswordError = '';

    if (!this.password) {
      this.passwordError = 'Veuillez saisir un mot de passe';
      return false;
    }

    if (this.password.length < 8) {
      this.passwordError = 'Le mot de passe doit contenir au moins 8 caractères';
      return false;
    }

    if (!this.confirmPassword) {
      this.confirmPasswordError = 'Veuillez confirmer votre mot de passe';
      return false;
    }

    if (this.password !== this.confirmPassword) {
      this.confirmPasswordError = 'Les mots de passe ne correspondent pas';
      return false;
    }

    return true;
  }

  onSubmit() {
    if (!this.validateForm()) {
      return;
    }

    this.isLoading = true;
    this.message = '';
    this.isError = false;

    this.authService.resetPassword(this.token, this.password).subscribe({
      next: (response) => {
        this.isLoading = false;
        this.isError = false;
        this.message = response.message;
        
        // Démarrer le compte à rebours pour la redirection
        this.startCountdown();
      },
      error: (err) => {
        this.isLoading = false;
        this.isError = true;
        this.message = err.error?.message || 'Une erreur est survenue lors de la réinitialisation.';
        console.error(err);
      }
    });
  }

  private startCountdown(): void {
    this.countdownSubscription = interval(1000).subscribe(() => {
      this.countdown--;
      if (this.countdown <= 0) {
        this.router.navigate(['/login']);
      }
    });
  }
}
