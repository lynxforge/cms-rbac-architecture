import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class UserService {

    private api = 'http://localhost:5000/api/admin/users';

    constructor(private http: HttpClient) { }

    createUser(data: FormData): Observable<any> {
        return this.http.post(this.api, data);
    }

    getUsers(): Observable<any> {
        return this.http.get(this.api);
    }

    getUserById(id: string): Observable<any> {
        return this.http.get(`${this.api}/${id}`);
    }

    updateUser(id: string, data: FormData): Observable<any> {
        return this.http.put(`${this.api}/${id}`, data);
    }

    deleteUser(id: string): Observable<any> {
        return this.http.delete(`${this.api}/${id}`);
    }

    bulkDeleteUsers(ids: string[]): Observable<any> {
        return this.http.post(`${this.api}/bulk-delete`, { ids });
    }
}
