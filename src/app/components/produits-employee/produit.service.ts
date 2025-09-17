import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Produit } from '../acceuil/produit.model';
import { API_CONFIG, buildApiUrl } from '../../services/api-config';

@Injectable({
  providedIn: 'root'
})
export class ProduitService {
  private apiUrl = 'https://localhost:7004/api';

  constructor(private http: HttpClient) { }

 

  getProduits() {
    console.log('getAllProduits', localStorage.getItem('token'));
     return this.http.get<Produit[]>(buildApiUrl('/api/produit'));
  }

    // Nouvelle méthode pour récupérer les produits par ID d'employé
    getProduitsByEmployeeId(employeeId: string): Observable<Produit[]> {
      console.log('getProduitsByEmployeeId', employeeId);
      return this.http.get<Produit[]>(buildApiUrl(`/api/produit/employee/${employeeId}`));
    }
    
  getApprovedProducts() {
    console.log('getAllapprovedProduits', localStorage.getItem('token'));
     return this.http.get<Produit[]>(buildApiUrl('/api/produit/approved'));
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
 

  createProduit(produit: FormData) {
    return this.http.post(buildApiUrl('/api/produit/'), produit);
  }

  updateProduit(id: number, formData: FormData) {

    return this.http.put<Produit>(
      this.apiUrl + '/produit/' + id, formData
    );
  }




  deleteProduit(id: number) {
    return this.http.delete(buildApiUrl('/api/produit/' + id));
  }


}