import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';


import { Observable } from 'rxjs';
import { IEmployee } from './user';

import { API_CONFIG, buildApiUrl } from '../../services/api-config';

@Injectable({
  providedIn: 'root',
})
export class HttpService {

  http = inject(HttpClient);
  toaster: any;


  //API for employee
  postLogin(employee: IEmployee) {
    return this.http.post(buildApiUrl('/api/Employee/login/'), employee); // Assurez-vous que l'URL correspond à celle de votre API
  }

  createEmployee(employee: IEmployee) {
    return this.http.post(buildApiUrl('/api/Employee/register/'), employee);
  }

  getEmployee(employeeId: number) {
    return this.http.get<IEmployee>(
      buildApiUrl('/api/Employee/' + employeeId)
    );
  }

  getAllEmployee() {
    console.log('getAllEmployee', localStorage.getItem('token'));
    return this.http.get<IEmployee[]>(buildApiUrl('/api/Employee'));
  }


  updateEmployee(employeeId: number, employee: IEmployee) {

    return this.http.put<IEmployee>(
      buildApiUrl('/api/Employee/' + employeeId),
      employee
    );
  }
  deleteEmployee(employeeId: number) {
    return this.http.delete(buildApiUrl('/api/Employee/' + employeeId));
  }
 


  


}
