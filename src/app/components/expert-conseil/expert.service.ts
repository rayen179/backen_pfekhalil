import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Expert {
  id: number;
  nom: string;
  specialite: string;
  email: string;
  description: string;
  phone?: string;
  certification?: string[];
   avatarUrl?: string;        // URL de la photo
  yearsOfExperience?: number; // nombre d'années
  rating?: number;           // note moyenne
  clientsAccompagnes?: number; // nombre de clients accompagnés
}

@Injectable({
  providedIn: 'root'
})
export class ExpertService {

  private readonly apiUrl = 'http://localhost:5037/api/expertJuridique';

  constructor(private readonly http: HttpClient) { }

  getExperts(): Observable<Expert[]> {
    return this.http.get<Expert[]>(this.apiUrl);
  }
}