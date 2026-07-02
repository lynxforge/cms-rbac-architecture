import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";

export interface Tag {
    _id: string;
    name: string;
    slug: string;
    description?: string;
    count?: number;
    status: "Active" | "Inactive";
    createdAt: string;
}

export interface Tags {
    tags: Tag[];
    total: number;
    page: number;
    totalPages: number;
}

@Injectable({ providedIn: 'root' })
export class TagService {
    api = 'http://localhost:5000/api/admin/tags';

    constructor(private http: HttpClient) { }

    getAll(filters: any = {}): Observable<Tags> {

        let params = new HttpParams();

        if (filters.page) {
            params = params.set("page", filters.page);
        }

        if (filters.limit) {
            params = params.set("limit", filters.limit);
        }

        if (filters.search) {
            params = params.set("search", filters.search);
        }

        if (filters.status) {
            params = params.set("status", filters.status);
        }

        return this.http.get<Tags>(this.api, { params });

    }

    getAllTags() {
        return this.getAll();
    }

    getById(id: string) {
        return this.http.get<Tag>(`${this.api}/${id}`);
    }

    create(data: any) {
        return this.http.post(this.api, data);
    }

    createTag(data: any) {
        return this.create(data);
    }

    update(id: string, data: any) {
        return this.http.put(`${this.api}/${id}`, data);
    }

    updateTag(id: string, data: any) {
        return this.update(id, data);
    }

    delete(id: string) {
        return this.http.delete(`${this.api}/${id}`);
    }

    deleteTag(id: string) {
        return this.delete(id);
    }

    bulkDelete(ids: string[]) {
        return this.http.request("delete", `${this.api}/bulk`, { body: { ids } });
    }
}
