import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FastapiService {
  private apiUrl = 'http://localhost:8000';


  constructor(private http: HttpClient) { }

  analyzeCode(code: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/analyze/`, { code });
  }

  securityCode(code: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/security/`, { code });
  }
}
