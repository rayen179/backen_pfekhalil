import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-welcome',
  standalone: true,
  imports: [],
  templateUrl: './welcome.component.html',
  styleUrls: ['./welcome.component.css']
})
export class WelcomeComponent {
  constructor(private router: Router) {}

  onGetStarted() {
    this.router.navigate(['/design']);
  }

  onSkipTutorial() {
    // TODO: Passer le tutoriel, navigation ou autre action
    console.log('Skip tutorial clicked');
  }
} 