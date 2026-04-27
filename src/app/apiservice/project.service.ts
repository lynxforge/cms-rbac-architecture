import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  private api = 'http://localhost:5000/api/admin/projects';

  constructor(private http: HttpClient) {}

  getAllProjects() {
    return this.http.get<{projects: any[], total: number}>(this.api, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    });
  }
}
