import { Component } from '@angular/core';
import { inject } from '@angular/core';
import { HttpService } from '../../http.service';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { IEmployee } from '../interfaces/user';
import { MatDialog } from '@angular/material/dialog';
import { EmployeeFormComponent } from '../employee-form/employee-form.component';
import { FormsModule } from '@angular/forms';
import { DeleteConfirmationDialogComponent } from './delete-confirmation-dialog.component';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [MatIconModule,MatTableModule, MatButtonModule, FormsModule,RouterModule],
  templateUrl: './employee-list.component.html',
  styleUrl: './employee-list.component.css'
})
export class EmployeeListComponent {
  router = inject(Router);
  employeeList: IEmployee[] = [];
  filteredEmployeeList: IEmployee[] = [];
  searchTerm: string = '';
  httpService = inject(HttpService);
  toaster = inject(ToastrService);
  route = inject(ActivatedRoute);
  dialog = inject(MatDialog);

  displayedColumns: string[] = [
    'id',
    'name',
    'email',
    'password',
    'nb_point',
    'type_utilisateur',
    'action',
  ];

  ngOnInit() {
    this.getEmployeeFromServer();
  }
  navigateToEdit(id: number) {
    this.router.navigate(['/edit-employee', id]);
  }

  getEmployeeFromServer() {
    this.httpService.getAllEmployee().subscribe((result) => {
      this.employeeList = result;
      this.filteredEmployeeList = [...this.employeeList];
      console.log(this.employeeList);
    });
  }

  filterEmployees(): void {
    if (!this.searchTerm.trim()) {
      this.filteredEmployeeList = [...this.employeeList];
      return;
    }

    const searchTermLower = this.searchTerm.toLowerCase();
    this.filteredEmployeeList = this.employeeList.filter(employee =>
      employee.name.toLowerCase().includes(searchTermLower) ||
      employee.email.toLowerCase().includes(searchTermLower)
    );
  }

 /* edit(id: number) {
    console.log(id);
    this.router.navigateByUrl('/Employee/' + id);
  }*/

  delete(id: number) {
    const dialogRef = this.dialog.open(DeleteConfirmationDialogComponent, {
      width: '400px',
      data: { employeeId: id }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === true) {
        this.httpService.deleteEmployee(id).subscribe(() => {
          console.log('deleted');
          this.getEmployeeFromServer();
          this.toaster.success('Employé supprimé avec succès');
        });
      }
    });
  }

  // Nouvelle méthode pour ouvrir le dialogue de création
  openCreateDialog() {
    const dialogRef = this.dialog.open(EmployeeFormComponent, {
      width: '1000px',
      data: { isEdit: false }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 'success') {
        this.getEmployeeFromServer(); // Rafraîchir la liste
        this.toaster.success('Employee created successfully');
      }
    });
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }

  navigateToaccueil() {
    this.router.navigate(['/menuadmin']);
  }


  
}
