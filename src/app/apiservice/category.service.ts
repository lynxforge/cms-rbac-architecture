import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";

@Injectable({ providedIn: 'root' })
export class CategoryService {
    api = 'http://localhost:5000/api/admin/categories';

    constructor(private http: HttpClient) { }

    getCategories() {
        return this.http.get<any>(this.api);
    }

    getById(id: string) {
        return this.http.get(`${this.api}/${id}`);
    }

    create(data: any) {
        return this.http.post(this.api, data);
    }

    update(id: string, data: any) {
        return this.http.put(`${this.api}/${id}`, data);
    }

    delete(id: string) {
        return this.http.delete(`${this.api}/${id}`);
    }

    bulkDelete(ids: string[]) {
        return this.http.request('delete', `${this.api}/bulk`, { body: { ids } });
    }
}