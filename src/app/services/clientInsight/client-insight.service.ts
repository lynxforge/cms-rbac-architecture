import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class ClientInsightService {

  private baseUrl = 'http://localhost:5000/api/admin/client-insight';

  constructor(private http: HttpClient) {}

  // 🔐 AUTH HEADERS
  private getHeaders() {
    return {
      headers: new HttpHeaders({
        Authorization: `Bearer ${localStorage.getItem('token')}`
      })
    };
  }

  // 📥 GET ALL
  getAllInsights() {
    return this.http.get(this.baseUrl, this.getHeaders());
  }

  // ➕ CREATE
  createInsight(data: FormData) {
    return this.http.post(this.baseUrl, data, this.getHeaders());
  }

  // ✏️ UPDATE
  updateInsight(id: string, data: any) {
    return this.http.put(`${this.baseUrl}/${id}`, data, this.getHeaders());
  }

  // ❌ DELETE ONE
  deleteInsight(id: string) {
    return this.http.delete(`${this.baseUrl}/${id}`, this.getHeaders());
  }

  // ❌ BULK DELETE (IMPORTANT)
  // bulkDelete(ids: string[]): Observable<void> {
  //   return this.http.delete(`${this.baseUrl}/bulk`, {
  //     ...this.getHeaders(),
  //     body: { ids }
  //   });
  // Change it to:
bulkDelete(selected: any[]): Observable<void> {
  return this.http.post<void>('/api/insights/bulk-delete', { ids: selected });
  // ✅ Returns Observable so caller can subscribe
};
  }

