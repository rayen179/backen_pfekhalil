import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG, buildApiUrl } from './api-config';

@Injectable({
  providedIn: 'root'
})
export class FileUploadService {

  constructor(private http: HttpClient) { }

  uploadFile(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);

    return this.http.post(buildApiUrl(API_CONFIG.FILE_UPLOAD.UPLOAD), formData);
  }

  getAllFiles(): Observable<any> {
    return this.http.get(buildApiUrl(API_CONFIG.FILE_UPLOAD.BASE));
  }

  getFileById(id: number): Observable<any> {
    return this.http.get(buildApiUrl(API_CONFIG.FILE_UPLOAD.BY_ID(id)));
  }

  deleteFile(id: number): Observable<any> {
    return this.http.delete(buildApiUrl(API_CONFIG.FILE_UPLOAD.BY_ID(id)));
  }
}
