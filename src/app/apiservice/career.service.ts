import { Injectable /*, Inject, PLATFORM_ID*/ } from '@angular/core';
import { HttpClient, /*HttpHeaders*/ } from '@angular/common/http';
import { Observable } from 'rxjs';
// import { isPlatformBrowser } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class CareerService {
    // private api = 'http://192.168.1.6:5000/api/admin/careers';
    private api = 'http://192.168.0.133:5000/api/admin/careers';
    // private api = 'http://localhost:5000/api/admin/careers';

    constructor(private http: HttpClient) { }

    getAll(status?: string): Observable<any> {
        let url = `${this.api}/all`;

        if (status) {
            url += `?status=${status}`;
        }
        return this.http.get(url);
    }

    getById(id: string): Observable<any> {
        return this.http.get(`${this.api}/${id}`);
    }

    create(data: any): Observable<any> {
        return this.http.post(this.api, data);
    }

    update(id: string, data: any): Observable<any> {
        return this.http.put(`${this.api}/${id}`, data);
    }

    delete(id: string): Observable<any> {
        return this.http.delete(`${this.api}/${id}`);
    }

    deleteAll(): Observable<any> {
        return this.http.delete(`${this.api}`);
    }

    bulkDelete(ids: string[]): Observable<any> {
        return this.http.delete(`${this.api}/bulk`, { body: { ids } });
    }
}
