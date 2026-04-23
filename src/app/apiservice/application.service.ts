import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ApplicationService {

  // private api = 'http://localhost:5000/api/applications';
  private api = 'http://192.168.0.133:4000/api/applications';

  constructor(private http: HttpClient) {}

  getCount(careerId: string) {
    return this.http.get<{ count: number }>(`${this.api}/count/${careerId}`);
  }

  getAll() {
    return this.http.get(`${this.api}`);
  }

  getByCareer(careerId: string) {
    return this.http.get(`${this.api}/career/${careerId}`);
  }

}