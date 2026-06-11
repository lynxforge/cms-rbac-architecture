import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ServicesService {

    private api = 'http://localhost:5000/api/admin/services';

    constructor(private http: HttpClient) { }

    getServices(params: any): Observable<any> {
        return this.http.get<any>(this.api, { params });
    }

    getServiceById(id: string): Observable<any> {
        return this.http.get(`${this.api}/${id}`);
    }

    createService(data: FormData): Observable<any> {
        return this.http.post(this.api, data);
    }

    deleteService(id: string): Observable<any> {
        return this.http.delete(`${this.api}/${id}`);
    }

    updatedService(id: string, data: FormData) {
        return this.http.put(`${this.api}/${id}`, data);
    }

    bulkDelete(ids: string[]): Observable<any> {
        return this.http.delete(`${this.api}/bulk`, {
            body: { ids }
        });
    }
}