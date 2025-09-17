import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Produit, ProduitCreateDto } from '../interfaces/produit';
import { API_CONFIG, buildApiUrl, buildImageUrl } from './api-config';

@Injectable({
  providedIn: 'root'
})
export class ProduitService {

  constructor(private http: HttpClient) { }

  // Récupérer tous les produits
  getProduits(): Observable<Produit[]> {
    return this.http.get<Produit[]>(buildApiUrl(API_CONFIG.PRODUITS.LIST));
  }

  // Récupérer un produit par ID
  getProduitById(id: number): Observable<Produit> {
    return this.http.get<Produit>(buildApiUrl(API_CONFIG.PRODUITS.BY_ID(id)));
  }

  // Créer un nouveau produit
  createProduit(produit: ProduitCreateDto): Observable<Produit> {
    const formData = new FormData();
    formData.append('nom', produit.nom);
    formData.append('description', produit.description);
    formData.append('montant', produit.montant.toString());
    formData.append('pourcentage', produit.pourcentage.toString());
    formData.append('dateDeDebut', produit.dateDeDebut);
    formData.append('dateDeFin', produit.dateDeFin);
    formData.append('imageFile', produit.imageFile);

    return this.http.post<Produit>(buildApiUrl(API_CONFIG.PRODUITS.CREATE), formData);
  }

  // Mettre à jour un produit
  updateProduit(id: number, produit: Produit): Observable<any> {
    return this.http.put(buildApiUrl(API_CONFIG.PRODUITS.UPDATE(id)), produit);
  }

  // Supprimer un produit
  deleteProduit(id: number): Observable<any> {
    return this.http.delete(buildApiUrl(API_CONFIG.PRODUITS.DELETE(id)));
  }
} 