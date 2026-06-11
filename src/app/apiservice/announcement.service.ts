import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AnnouncementService {

  //private api = 'http://192.168.1.6:5000/api/admin/announcements';
  // private api = 'http://192.168.0.135:5000/api/admin/announcements';
  private api = 'http://localhost:5000/api/admin/announcements';

  constructor(private http: HttpClient) { }

  private getHeaders(): HttpHeaders {
    const token = sessionStorage.getItem('token');
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }

  private buildFormData(data: any, file?: File): FormData {
    const formData = new FormData();
    Object.keys(data).forEach(key => {
      const value = data[key];
      if (value === null || value === undefined) return;
      if (Array.isArray(value)) {
        formData.append(key, JSON.stringify(value));
      } else {
        formData.append(key, value);
      }
    });
    if (file) formData.append('featureImage', file);
    return formData;
  }

  getAll(): Observable<any> {
    return this.http.get(this.api, { headers: this.getHeaders() });
  }

  getById(id: string): Observable<any> {
    return this.http.get(`${this.api}/${id}`, { headers: this.getHeaders() });
  }

  create(data: any, file?: File): Observable<any> {
    return this.http.post(this.api, this.buildFormData(data, file), { headers: this.getHeaders() });
  }

  update(id: string, data: any, file?: File): Observable<any> {
    return this.http.put(`${this.api}/${id}`, this.buildFormData(data, file), { headers: this.getHeaders() });
  }

  delete(id: string): Observable<any> {
    return this.http.delete(`${this.api}/${id}`, { headers: this.getHeaders() });
  }

  deleteAll(): Observable<any> {
    return this.http.delete(`${this.api}`, { headers: this.getHeaders() });
  }

  bulkDelete(ids: string[]): Observable<any> {
    return this.http.delete(`${this.api}/bulk`, { headers: this.getHeaders(), body: { ids } });
  }
}