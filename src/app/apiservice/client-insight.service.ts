import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ClientInsightService {

  private api = 'http://localhost:5000/api/admin/client-insights';

  constructor(private http: HttpClient) {}

  createInsight(data: FormData) {
    return this.http.post(this.api, data, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    });
  }

  getAllInsights(paramsObj: any = {}) {
    let params = new HttpParams();
    Object.keys(paramsObj).forEach(key => {
      if (paramsObj[key]) params = params.set(key, paramsObj[key]);
    });

    return this.http.get(this.api, {
      params,
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    });
  }

  updateInsight(id: string, data: any) {
    return this.http.put(`${this.api}/${id}`, data, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    });
  }

  deleteInsight(id: string) {
    return this.http.delete(`${this.api}/${id}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    });
  }

  bulkDelete(selected: string[]) {
    return this.http.post(`${this.api}/bulk-delete`, { ids: selected }, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    });
  }
}
