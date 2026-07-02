import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";

@Injectable({ providedIn: 'root' })

export class CommentsService {
    private api = 'http://localhost:5000/api/admin/comments';

    constructor(private http: HttpClient) { }

    getCount(id: string) {
        return this.http.get<{ count: number }>(`${this.api}/count/${id}`);
    }

    getAll() {
        return this.http.get(`${this.api}`);
    }

    getByCareer(id: string) {
        return this.http.get(`${this.api}/career/${id}`);
    }

    getByPost(postId: string) {
        return this.http.get(`${this.api}/post/${postId}`);
    }

    updateStatus(id: string, status: string) {
        return this.http.patch(`${this.api}/${id}/status`, { status });
    }

    delete(id: string) {
        return this.http.delete(`${this.api}/${id}`);
    }

    bulkDelete(ids: string[]) {
        return this.http.post(`${this.api}/bulk-delete`, { ids });
    }

    deleteAll() {
        return this.http.delete(`${this.api}/delete-all`);
    }
}
