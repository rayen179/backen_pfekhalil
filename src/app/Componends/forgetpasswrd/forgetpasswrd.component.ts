import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { LoginComponent } from "../login/login.component";
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-forgetpasswrd',
  standalone: true,
  imports: [CommonModule, MatListModule, MatIconModule,RouterLink],
  templateUrl: './forgetpasswrd.component.html',
  styleUrl: './forgetpasswrd.component.css'
})
export class ForgetpasswrdComponent {
updateProfile() {
throw new Error('Method not implemented.');
}
selectedSection: string = 'forgetpassword'; // Par défaut, affiche la section "Accueil"
showSection(section: string) {
  this.selectedSection = section;
}




}
