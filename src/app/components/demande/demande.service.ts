import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Demande } from './demande';
import { API_CONFIG, buildApiUrl, buildImageUrl } from './api-config';

@Injectable({
  providedIn: 'root'
})
export class DemandeService {

  private apiUrl = 'https://localhost:7004/api';

  constructor(private http: HttpClient) { }

 

  getDemande() {
    console.log('getAllDemande', localStorage.getItem('token'));
     return this.http.get<Demande[]>(buildApiUrl('/api/Demande'));
  }
 

  createDemande(image: File): Observable<Demande> {
    const formData = new FormData();
    formData.append('image', image);
    return this.http.post<Demande>(`${this.apiUrl}/wwwroot/Demande`, formData);
  }
 

  createDemandes(Demande: FormData) {
    return this.http.post(buildApiUrl('/api/Demande/'), Demande);
  }

  updateDemande(id: number, formData: FormData) {

    return this.http.put<Demande>(
      this.apiUrl + '/Demande/' + id, formData
    );
  }




  deleteDemandet(id: number) {
    return this.http.delete(buildApiUrl('/api/Demande/' + id));
  }
} 