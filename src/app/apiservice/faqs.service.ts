import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
    providedIn: 'root'
})
export class FaqsService {

    private api = 'http://localhost:5000/api/admin/faqs';

    constructor(private http: HttpClient) { }

    getAll() {
        return this.http.get(`${this.api}`);
    }

    getById(id: string) {
        return this.http.get(`${this.api}/${id}`);
    }

    create(data: any) {
        return this.http.post(`${this.api}`, data);
    }

    update(id: string, data: any) {
        return this.http.put(`${this.api}/${id}`, data);
    }

    updateStatus(id: string, status: string) {
        return this.http.patch(`${this.api}/${id}/status`, { status }
        );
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