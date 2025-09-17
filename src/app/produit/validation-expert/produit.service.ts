import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Produit } from './produit.model';
import { API_CONFIG, buildApiUrl } from '../../services/api-config';

@Injectable({
  providedIn: 'root'
})
export class ProduitService {
  private apiUrl = 'https://localhost:7004/api';

  constructor(private http: HttpClient) { }

  getPendingProducts() {
    console.log('getAllpendingProduits', localStorage.getItem('token'));
    return this.http.get<Produit[]>(buildApiUrl('/api/produit/pending'));
  }

  getApprovedProducts() {
    console.log('getAllapprovedProduits', localStorage.getItem('token'));
    return this.http.get<Produit[]>(buildApiUrl('/api/produit/approved'));
  }

  getProduits() {
    console.log('getAllProduits', localStorage.getItem('token'));
    return this.http.get<Produit[]>(buildApiUrl('/api/produit'));
  }

  getProduitByID(id: number) {
    return this.http.get<Produit>(
      buildApiUrl('/api/produit/' + id)
    );
  }

  createProduits(image: File): Observable<Produit> {
    const formData = new FormData();
    formData.append('image', image);
    return this.http.post<Produit>(`${this.apiUrl}/wwwroot/uploads`, formData);
  }

  approveProduct(id: number) {
    console.log('getAllapproveProduits', localStorage.getItem('token'));
    return this.http.patch(buildApiUrl(`/api/produit/${id}/approve`), {});
  }

  /**
   * Appelle l'endpoint d'approbation réservé à l'utilisateur privilégié (ID '12').
   * @param id L'ID du produit à approuver.
   */
  approveProductPrivileged(id: number) {
    console.log('Calling privileged approve endpoint for product ID:', id);
    // Notez l'URL qui correspond exactement à la nouvelle route du backend
    return this.http.patch(buildApiUrl(`/api/produit/${id}/approve-privileged`), {});
  }

  rejectProduct(id: number) {
    console.log('getAllrejectProduits', localStorage.getItem('token'));
    return this.http.patch(buildApiUrl(`/api/produit/${id}/reject`), {});
  }

  createProduit(produit: FormData) {
    return this.http.post(buildApiUrl('/api/produit/'), produit);
  }

  updateProduit(id: number, formData: FormData) {
    return this.http.put<Produit>(
      this.apiUrl + '/produit/' + id, formData
    );
  }

  updateProduits(id: number, produit: Produit): Observable<Produit> {
    return this.http.put<Produit>(`${this.apiUrl}/${id}`, produit);
  }

  deleteProduit(id: number) {
    return this.http.delete(buildApiUrl('/api/produit/' + id));
  }

  deleteProduits(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}