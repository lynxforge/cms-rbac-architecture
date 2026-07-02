import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface AnnouncementApiResponse {
  _id: string;
  title: string;
  status: string;
  featureImage?: string;
  createdBy?: { name?: string } | string;
  category?: { name?: string } | string;
  mode?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface AnnouncementListResponse {
  announcements: AnnouncementApiResponse[];
  total?: number;
}

@Injectable({ providedIn: 'root' })
export class AnnouncementService {

  // private api = 'http://192.168.1.6:5000/api/admin/announcements';
  // private api = 'http://192.168.0.135:5000/api/admin/announcements';
  private api = 'http://localhost:5000/api/admin/announcements';

  constructor(private http: HttpClient) { }

  private buildFormData(data: Record<string, unknown>, file?: File): FormData {
    const formData = new FormData();
    Object.keys(data).forEach(key => {
      const value = data[key];
      if (value === null || value === undefined) return;
      if (Array.isArray(value)) {
        formData.append(key, JSON.stringify(value));
      } else {
        formData.append(key, value as string | Blob);
      }
    });
    if (file) formData.append('featureImage', file);
    return formData;
  }

  getAll(): Observable<AnnouncementListResponse | AnnouncementApiResponse[]> {
    return this.http.get<AnnouncementListResponse | AnnouncementApiResponse[]>(this.api);
  }

  getById(id: string): Observable<AnnouncementApiResponse> {
    return this.http.get<AnnouncementApiResponse>(`${this.api}/${id}`);
  }

  create(data: Record<string, unknown>, file?: File): Observable<AnnouncementApiResponse> {
    return this.http.post<AnnouncementApiResponse>(this.api, this.buildFormData(data, file));
  }

  update(id: string, data: Record<string, unknown>, file?: File): Observable<AnnouncementApiResponse> {
    return this.http.put<AnnouncementApiResponse>(`${this.api}/${id}`, this.buildFormData(data, file));
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.api}/${id}`);
  }

  deleteAll(): Observable<void> {
    return this.http.delete<void>(`${this.api}`);
  }

  bulkDelete(ids: string[]): Observable<void> {
    return this.http.delete<void>(`${this.api}/bulk`, { body: { ids } });
  }
}