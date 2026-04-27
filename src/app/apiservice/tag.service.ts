import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";

@Injectable({ providedIn: 'root' })
export class TagService {
    api = 'http://localhost:5000/api/admin/tags';

    constructor(private http: HttpClient) { }

    getAllTags() {
        return this.http.get<any[]>(this.api);
    }

    createTag(data: any) {
        return this.http.post(this.api, data);
    }

    updateTag(id: string, data: any) {
        return this.http.put(`${this.api}/${id}`, data);
    }

    deleteTag(id: string) {
        return this.http.delete(`${this.api}/${id}`);
    }
}
