import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, throwError, timeout } from 'rxjs';
import { API_CONFIG, buildApiUrl } from './api-config';
import { DistribuerGains, GainDistribue, Investissement, InvestissementCreate } from '../interfaces/investissement.model';

@Injectable({ providedIn: 'root' })
export class InvestissementService {
  private readonly http = inject(HttpClient);

  getAllInvestissementsWithDetails(): Observable<Investissement[]> {
    const url = buildApiUrl(API_CONFIG.INVESTISSEMENTS.DETAILS);
    return this.http
      .get<Investissement[]>(url)
      .pipe(timeout(API_CONFIG.TIMEOUT), catchError(this.handleError));
  }

  getInvestissementsByEmployeeId(employeeId: number): Observable<Investissement[]> {
    const url = buildApiUrl(API_CONFIG.INVESTISSEMENTS.BY_EMPLOYEE(employeeId));
    return this.http
      .get<Investissement[]>(url)
      .pipe(timeout(API_CONFIG.TIMEOUT), catchError(this.handleError));
  }

  creerInvestissement(data: InvestissementCreate): Observable<Investissement> {
    const url = buildApiUrl(API_CONFIG.INVESTISSEMENTS.CREATE);
    return this.http
      .post<Investissement>(url, data, { headers: API_CONFIG.DEFAULT_HEADERS })
      .pipe(timeout(API_CONFIG.TIMEOUT), catchError(this.handleError));
  }

  distribuerGains(data: DistribuerGains): Observable<GainDistribue[]> {
    const url = buildApiUrl(API_CONFIG.INVESTISSEMENTS.DISTRIBUER_GAINS);
    return this.http
      .post<GainDistribue[]>(url, data, { headers: API_CONFIG.DEFAULT_HEADERS })
      .pipe(timeout(API_CONFIG.TIMEOUT), catchError(this.handleError));
  }

  deleteInvestissement(id: number): Observable<void> {
    const url = buildApiUrl(API_CONFIG.INVESTISSEMENTS.DELETE(id));
    return this.http
      .delete<void>(url)
      .pipe(timeout(API_CONFIG.TIMEOUT), catchError(this.handleError));
  }

  private handleError(error: any) {
    const message = error?.error?.message || error?.message || 'Erreur réseau';
    return throwError(() => new Error(message));
  }
}




export { Investissement };
