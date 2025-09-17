import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { RouterOutlet,ActivatedRoute, RouterLink  } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [RouterLink,MatIconModule,CommonModule, FormsModule],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent {
  code: string = '';
  isCodeValid: boolean = false;
  showComponents: boolean = false;
  hasAttempted: boolean = false;
  codeDigits: string[] = ['', '', '', ''];

  constructor(private router: Router) {}

  verifyCode() {
    this.hasAttempted = true;
    const code = this.codeDigits.join('');
    if (code === '0000') {
      this.isCodeValid = true;
      this.showComponents = true;
      this.router.navigate(['/menuadmin']);
    } else {
      this.isCodeValid = false;
      this.showComponents = false;
      
      // Afficher l'alerte SweetAlert2 pour code incorrect
      Swal.fire({
        icon: 'error',
        title: 'Code incorrect',
        text: 'Le code d\'accès administrateur est incorrect. Veuillez réessayer.',
        confirmButtonText: 'OK',
        confirmButtonColor: '#dc3545',
        background: '#fff',
        backdrop: `
          rgba(0,0,123,0.4)
          url("/assets/images/nyan-cat.gif")
          left top
          no-repeat
        `
      });
    }
  }

  onInput(index: number, event: any) {
    const input = event.target;
    const value = input.value;
    if (value.length > 0 && index < 3) {
      const nextInput = input.parentElement.children[index + 1];
      if (nextInput) {
        nextInput.focus();
      }
    }
    if (value.length === 0 && index > 0) {
      const prevInput = input.parentElement.children[index - 1];
      if (prevInput) {
        prevInput.focus();
      }
    }
  }

  isCodeComplete(): boolean {
    return this.codeDigits.every(d => d.length === 1);
  }

  navigateToMenu() {
    this.router.navigate(['/menu']);
  }
  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  } 

  onGetStarted() {
    this.router.navigate(['/accueil']);
  }
}
