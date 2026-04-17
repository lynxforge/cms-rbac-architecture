import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ClientInsightService {

  private api = 'http://localhost:5000/api/client-insight';

  constructor(private http: HttpClient) {}

  createInsight(data: FormData) {
    return this.http.post(this.api, data);
  }

  getAllInsights(paramsObj: any = {}) {
    let params = new HttpParams();
    Object.keys(paramsObj).forEach(key => {
      if (paramsObj[key]) params = params.set(key, paramsObj[key]);
    });

    return this.http.get(this.api, { params });
  }

  updateInsight(id: string, data: any) {
    return this.http.put(`${this.api}/${id}`, data);
  }

  deleteInsight(id: string) {
    return this.http.delete(`${this.api}/${id}`);
  }
}