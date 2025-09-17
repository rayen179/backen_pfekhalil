import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { LoginComponent } from "../login/login.component";
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-updatepassword',
  standalone: true,
  imports: [CommonModule, MatListModule, MatIconModule, LoginComponent,RouterLink],
  templateUrl: './updatepassword.component.html',
  styleUrl: './updatepassword.component.css'
})
export class UpdatepasswordComponent {
  updateProfile() {
    throw new Error('Method not implemented.');
    }
    selectedSection: string = 'updatepassword'; // Par défaut, affiche la section "Accueil"
    showSection(section: string) {
      this.selectedSection = section;
    }
}
