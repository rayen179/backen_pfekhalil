import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-delete-confirmation-dialog',
  standalone: true,
  imports: [MatDialogModule, FormsModule, MatButtonModule, MatFormFieldModule, MatInputModule],
  template: `
    <h2 mat-dialog-title>Confirmer la suppression</h2>
    <mat-dialog-content>
      <p>Pour confirmer la suppression, veuillez écrire : "oui je veux supprimier cette employee"</p>
      <mat-form-field appearance="fill" class="w-100">
        <mat-label>Confirmation</mat-label>
        <input matInput [(ngModel)]="confirmationText" placeholder="Écrivez le texte de confirmation">
      </mat-form-field>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button (click)="onNoClick()">Annuler</button>
      <button mat-raised-button color="warn" [disabled]="!isConfirmationValid()" (click)="onYesClick()">
        Supprimer
      </button>
    </mat-dialog-actions>
  `,
  styles: [`
    .w-100 {
      width: 100%;
    }
    mat-dialog-content {
      min-width: 300px;
    }
  `]
})
export class DeleteConfirmationDialogComponent {
  confirmationText: string = '';
  private readonly confirmationMessage = 'Oui, je veux supprimer cet employé';

  constructor(
    public dialogRef: MatDialogRef<DeleteConfirmationDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { employeeId: number }
  ) {}

  isConfirmationValid(): boolean {
    return this.confirmationText === this.confirmationMessage;
  }

  onNoClick(): void {
    this.dialogRef.close(false);
  }

  onYesClick(): void {
    if (this.isConfirmationValid()) {
      this.dialogRef.close(true);
    }
  }
}
