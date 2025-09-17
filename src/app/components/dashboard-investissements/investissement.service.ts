import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Investissement {
  id: number;
  employeeId: number;
  produitId: number;
  montantInvesti: number;
  dateInvestissement: string;
  nameEmployee?: string;
  nameProduit?: string;
}

@Injectable({
  providedIn: 'root'
})
export class InvestissementService {
  private apiUrl = 'https://localhost:5001/api/investissement'; // Ton URL backend

  constructor(private http: HttpClient) {}

  getAllInvestissements(): Observable<Investissement[]> {
    return this.http.get<Investissement[]>(`${this.apiUrl}/details`);
  }

  getInvestissementsByEmployee(employeeId: number): Observable<Investissement[]> {
    return this.http.get<Investissement[]>(`${this.apiUrl}/employee/${employeeId}`);
  }
}
