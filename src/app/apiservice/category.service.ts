import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";

export interface Category {
    _id: string;
    name: string;
    slug: string;
    description?: string;
    parent?: string | Category;
    level: number;
    status: "Active" | "Inactive";
    createdAt: string;
    children?: Category[];
}

export interface CategoryResponse {
    success?: boolean;
    categories: Category[];
    total: number;
    page: number;
    totalPages: number;
}

@Injectable({
    providedIn: "root",
})
export class CategoryService {
    private api = "http://localhost:5000/api/admin/categories";

    constructor(private http: HttpClient) { }

    getAll(filters: any = {}): Observable<CategoryResponse> {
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

        if (filters.module) {
            params = params.set("module", filters.module);
        }

        return this.http.get<CategoryResponse>(this.api, {
            params,
        });
    }

    getCategories(): Observable<CategoryResponse> {
        return this.getAll();
    }

    getCategoriesWithFilters(filters: any = {}): Observable<CategoryResponse> {
        return this.getAll(filters);
    }

    getCategoryTree(): Observable<any> {
        return this.http.get<any>(`${this.api}/tree`);
    }

    getParentCategories(): Observable<any> {
        return this.http.get<any>(`${this.api}/parents`);
    }

    getSubCategories(parentId: string): Observable<any> {
        return this.http.get<any>(
            `${this.api}/subcategories/${parentId}`
        );
    }

    getById(id: string): Observable<Category> {
        return this.http.get<Category>(`${this.api}/${id}`);
    }

    create(data: any): Observable<any> {
        return this.http.post(this.api, data);
    }

    update(id: string, data: any): Observable<any> {
        return this.http.put(`${this.api}/${id}`, data);
    }

    updateStatus(id: string, status: string): Observable<any> {
        return this.http.put(`${this.api}/${id}`, {
            status,
        });
    }

    delete(id: string): Observable<any> {
        return this.http.delete(`${this.api}/${id}`);
    }

    bulkDelete(ids: string[]): Observable<any> {
        return this.http.request("delete", `${this.api}/bulk`, {
            body: { ids },
        });
    }

    deleteAll(): Observable<any> {
        return this.http.delete(this.api);
    }
}