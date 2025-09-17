import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { buildApiUrl } from '../../services/api-config';

// DTOs (Data Transfer Objects) should match the C# DTOs
export interface InvestissementCreateDto {
  employeeId: number;
  produitId: number;
  montantInvesti: number;
}

export interface InvestissementDto {
  id: number;
  employeeId: number;
  produitId: number;
  montantInvesti: number;
  dateInvestissement: string;
}

@Injectable({
  providedIn: 'root'
})

export class InvestissementService {
  private apiUrl = 'https://localhost:7004/api/Investissement/'; // Replace with your actual API URL

  constructor(private http: HttpClient) { }

  /**
   * Creates a new investment by sending a POST request to the API.
   * @param investissementData The investment data to be sent.
   * @returns An observable of the created investment DTO.
   */
  createInvestment(investissementData: InvestissementCreateDto): Observable<InvestissementDto> {
    return this.http.post<InvestissementDto>(this.apiUrl, investissementData);
  }

  /**
   * Retrieves all investments by sending a GET request to the API.
   * @returns An observable of an array of investment DTOs.
   */
  getAllInvestments(): Observable<InvestissementDto[]> {
    return this.http.get<InvestissementDto[]>(this.apiUrl);
  }

  getinvesstisemnt() {
    console.log('getAllProduits', localStorage.getItem('token'));
     return this.http.get<InvestissementDto[]>(buildApiUrl('/api/Investissement/details'));
  }
}