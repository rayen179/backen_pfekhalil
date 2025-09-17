import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ExpertJuridique } from '../interfaces/expert-juridique';
import { API_CONFIG, buildApiUrl } from './api-config';

@Injectable({
  providedIn: 'root'
})
export class ExpertJuridiqueService {

  constructor(private http: HttpClient) { }

  // Récupérer tous les experts juridiques
  getExpertsJuridiques(): Observable<ExpertJuridique[]> {
    return this.http.get<ExpertJuridique[]>(buildApiUrl(API_CONFIG.EXPERTS_JURIDIQUES.LIST));
  }

  // Récupérer un expert juridique par ID
  getExpertJuridiqueById(id: number): Observable<ExpertJuridique> {
    return this.http.get<ExpertJuridique>(buildApiUrl(API_CONFIG.EXPERTS_JURIDIQUES.BY_ID(id)));
  }

  // Créer un nouvel expert juridique
  createExpertJuridique(expert: ExpertJuridique): Observable<ExpertJuridique> {
    return this.http.post<ExpertJuridique>(buildApiUrl(API_CONFIG.EXPERTS_JURIDIQUES.CREATE), expert);
  }

  // Mettre à jour un expert juridique
  updateExpertJuridique(id: number, expert: ExpertJuridique): Observable<any> {
    return this.http.put(buildApiUrl(API_CONFIG.EXPERTS_JURIDIQUES.UPDATE(id)), expert);
  }

  // Supprimer un expert juridique
  deleteExpertJuridique(id: number): Observable<any> {
    return this.http.delete(buildApiUrl(API_CONFIG.EXPERTS_JURIDIQUES.DELETE(id)));
  }
} 