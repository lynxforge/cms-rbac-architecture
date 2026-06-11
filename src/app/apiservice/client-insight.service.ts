import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class ClientInsightService {

  private api = 'http://localhost:5000/api/admin/client-insights';

  constructor(private http: HttpClient) { }

  getAllInsights() {
    return this.http.get(this.api);
  }

  createInsight(data: FormData) {
    return this.http.post(this.api, data);
  }

  updateInsight(id: string, data: any) {
    return this.http.put(`${this.api}/${id}`, data);
  }

  deleteInsight(id: string) {
    return this.http.delete(`${this.api}/${id}`);
  }

  getInsightById(id: string) {
    return this.http.get(`${this.api}/${id}`);
  }

  bulkDelete(ids: string[]): Observable<void> {
    return this.http.delete<void>(`${this.api}/bulk`, {
      body: { ids }
    });
  }
}