import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-start-design',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './start-design.component.html',
  styleUrl: './start-design.component.css'
})
export class StartDesignComponent {
  constructor(private router: Router) {}
  selectedOption: 'template' | 'promoteur' | 'admin' | null = null;
  selectedButton: 'template' | 'promoteur' | 'admin' | null = null;
  
  // Méthodes pour gérer les interactions
  selectOption(option: 'template' | 'promoteur' | 'admin') {
    this.selectedOption = option;
  }
  
  onSkipTutorial() {
    console.log('Tutorial skipped');
    // Ajouter la logique pour passer à l'étape suivante
  }
  
  onLanguageChange() {
    console.log('Language changed');
    // Ajouter la logique pour changer de langue
  }
  
  onPrevious() {
    this.router.navigate(['/']);

    // Ajouter la logique pour revenir à l'étape précédente
  }
  
  onNext() {
    console.log('Next clicked');
    // Ajouter la logique pour passer à l'étape suivante
  }
  
  onSelectTemplate(type: 'template' | 'promoteur' | 'admin') {
    this.selectedButton = type;
    // Ajouter la logique pour sélectionner un template
  }

  
  onSelectImage() {
    console.log('Image upload selected');
    // Ajouter la logique pour uploader une image
  }
  navigateToAcceuil() {
    this.router.navigate(['/accueil']);
  }
  navigateToMenuAdmin() {
    this.router.navigate(['/admin']);
  }
}
