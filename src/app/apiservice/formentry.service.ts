import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class FormEntryService {

    private api = 'http://localhost:5000/api/admin/entries';
    private apiForms = 'http://localhost:5000/api/admin/forms';

    constructor(private http: HttpClient) { }

    getAllEntries(): Observable<any> {
        return this.http.get<any>(this.api);
    }

    getEntriesByFormId(formId: string): Observable<any> {
        return this.http.get<any>(`${this.api}/form/${formId}`);
    }

    deleteEntry(id: string): Observable<any> {
        return this.http.delete(`${this.api}/${id}`);
    }

    getForms(): Observable<any> {
        return this.http.get<any>(this.apiForms);
    }
}