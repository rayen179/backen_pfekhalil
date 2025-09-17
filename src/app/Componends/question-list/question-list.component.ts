import { Component } from '@angular/core';
import { inject } from '@angular/core';
import { HttpService } from '../../http.service';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { IQuestion } from '../interfaces/question';
import { MatDialog } from '@angular/material/dialog';
import { CreeQuestionComponent } from '../cree-question/cree-question.component';
import { finalize } from 'rxjs/operators';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-question-list',
  standalone: true,
  imports: [MatTableModule, MatButtonModule, RouterLink,MatIconModule],
  templateUrl: './question-list.component.html',
  styleUrl: './question-list.component.css'
})
export class QuestionListComponent {
  router = inject(Router);
  questionList: IQuestion[] = [];
  httpService = inject(HttpService);
  toaster = inject(ToastrService);
  dialog = inject(MatDialog);
  snackBar = inject(MatSnackBar);

  displayedColumns: string[] = ['id', 'text', 'action'];
  isLoading = false;

  ngOnInit() {
    this.loadQuestions();
  }
  

  loadQuestions() {
    this.isLoading = true;
    this.httpService.getAllQuestion()
      .pipe(finalize(() => this.isLoading = false))
      .subscribe({
        next: (result) => this.questionList = result,
        error: (err) => {
          this.showError('Failed to load questions');
          console.error(err);
        }
      });
  }
  navigateToEdit(id: number) {
    this.router.navigate(['/edit-question', id]);
  }

  editQuestion(id: number) {
    this.isLoading = true;
    this.httpService.getQuestion(id)
      .pipe(finalize(() => this.isLoading = false))
      .subscribe({
        next: (question) => {
          const dialogRef = this.dialog.open(CreeQuestionComponent, {
            width: '700px',
            data: {
              question: question,  // Passer l'objet question complet
              isEdit: true
            }
          });
  
          dialogRef.afterClosed().subscribe(result => {
            if (result === 'success') {
              this.showSuccess('Question updated successfully');
              this.loadQuestions();
            } else if (result === 'error') {
              this.showError('Failed to update question');
            }
          });
        },
        error: (err) => {
          this.showError('Failed to load question for editing');
          console.error(err);
        }
      });
  }
  confirmDelete(id: number) {
    const confirmDialog = this.dialog.open(CreeQuestionComponent, {
      width: '400px',
      data: {
        isConfirmation: true,
        message: 'Are you sure you want to delete this question?'
      }
    });

    confirmDialog.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        this.deleteQuestion(id);
      }
    });
  }

  deleteQuestion(id: number) {
    this.isLoading = true;
    this.httpService.deleteQuestion(id)
      .pipe(finalize(() => this.isLoading = false))
      .subscribe({
        next: () => {
          this.showSuccess('Question deleted successfully');
          this.loadQuestions();
        },
        error: (err) => {
          this.showError('Failed to delete question');
          console.error(err);
        }
      });
  }

  openCreateDialog() {
    const dialogRef = this.dialog.open(CreeQuestionComponent, {
      width: '500px',
      data: { isEdit: false }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 'success') {
        this.showSuccess('Question created successfully');
        this.loadQuestions();
      }
    });
  }

  private showSuccess(message: string) {
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      panelClass: ['success-snackbar']
    });
  }

  private showError(message: string) {
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      panelClass: ['error-snackbar']
    });
  }

  navigateToMenu() {
    this.router.navigate(['/menuadmin']);
  }

logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  } 
}
