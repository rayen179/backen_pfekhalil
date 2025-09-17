import { Component } from '@angular/core';
import { RouterModule, Router} from '@angular/router';
import { inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
@Component({
  selector: 'app-analysefeedback',
  standalone: true,
  imports: [MatIconModule,RouterModule],
  templateUrl: './analysefeedback.component.html',
  styleUrl: './analysefeedback.component.css'
})
export class AnalysefeedbackComponent {
  router = inject(Router);
   logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }

  navigateToMenu() {
    this.router.navigate(['/menuadmin']);
  }

}
