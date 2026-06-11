import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class PostService {

  private api = 'http://localhost:5000/api/admin/posts';

  constructor(private http: HttpClient) {}

  createPost(data: FormData) {
    return this.http.post(this.api, data);
  }

  getPosts() {
    return this.http.get(this.api);
  }

  getPostById(id: string) {
    return this.http.get(`${this.api}/${id}`);
  }

  updatePost(id: string, data: FormData) {
    return this.http.put(`${this.api}/${id}`, data);
  }

  deletePost(id: string) {
    return this.http.delete(`${this.api}/${id}`);
  }
}