import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpService } from '../../http.service';
import { IEmployee } from '../../Componends/interfaces/user'; // Assurez-vous d'avoir cette interface
import { Location } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-edit-employee',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './edit-employee.component.html',
  styleUrls: ['./edit-employee.component.css']
})
export class EditEmployeeComponent implements OnInit {
  employee: IEmployee | undefined;
  isLoading = false;

  constructor(
    private route: ActivatedRoute,
    private httpService: HttpService,
    private location: Location,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.loadEmployee();
  }

  loadEmployee() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.isLoading = true;
    this.httpService.getEmployee(id).subscribe({
      next: (employee) => {
        this.employee = employee;
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
        this.showError('Failed to load employee data');
      }
    });
  }

  updateEmployee(updatedEmployee: IEmployee) {
    this.isLoading = true;
    this.httpService.updateEmployee(updatedEmployee.id, updatedEmployee).subscribe({
      next: () => {
        this.isLoading = false;
        this.showSuccess('Employee updated successfully');
        this.location.back();
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
        this.showError('Failed to update employee');
      }
    });
  }

  goBack() {
    this.location.back();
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
}