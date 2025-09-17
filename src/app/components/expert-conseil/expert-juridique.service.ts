import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ExpertJuridique } from '../expert-juridique/ExpertJuridique.model';
import { buildApiUrl } from '../../services/api-config';

@Injectable({
  providedIn: 'root'
})
export class ExpertJuridiqueService {
  private apiUrl = 'https://localhost:7004/api';

  constructor(private http: HttpClient) { }

 

  getExperts() {
    console.log('getAllExpertJuridique', localStorage.getItem('token'));
     return this.http.get<ExpertJuridique[]>(buildApiUrl('/api/expertJuridique'));
  }
 
  getExpert(id: number) {
    return this.http.get<ExpertJuridique>(
      buildApiUrl('/api/expertJuridique/' + id)
    );
  }

 
  
  createExpert(expert: ExpertJuridique) {
    return this.http.post(buildApiUrl('/api/expertJuridique/'), expert);
  }
  

 

  
  updateExperts(id: number, expert: ExpertJuridique) {

    return this.http.put<ExpertJuridique>(
      buildApiUrl('/api/expertJuridique/' + id),
      expert
    );
  }
  updateExpert(id: number, formData: FormData) {

    return this.http.put<ExpertJuridique>(
      this.apiUrl + '/expertJuridique/' + id, formData
    );
  }



  deleteExperts(id: number) {
    return this.http.delete(buildApiUrl('/api/expertJuridique/' + id));
  }

  
}
