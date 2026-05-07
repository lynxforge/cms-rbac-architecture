import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";

@Injectable({ providedIn: 'root' })

export class FormsService {

    private api = 'http://localhost:5000/api/admin/forms';

    constructor(private http: HttpClient) { }

    getForms(params: any): Observable<any> {
        return this.http.get<any>(this.api, { params });
    }

    getFormById(id: string): Observable<any> {
        return this.http.get(`${this.api}/${id}`);
    }

    createForm(data: FormData): Observable<any> {
        return this.http.post(this.api, data);
    }

    deleteForm(id: string): Observable<any> {
        return this.http.delete(`${this.api}/${id}`);
    }

    updatedForm(id: string, data: FormData) {
        return this.http.put(`${this.api}/${id}`, data);
    }

    bulkDelete(ids: string[]): Observable<any> {
        return this.http.delete(`${this.api}/bulk`, {
            body: { ids }
        });
    }

}