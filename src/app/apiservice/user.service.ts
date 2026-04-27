import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";

@Injectable({ providedIn: 'root' })
export class UserService {
    api = 'http://localhost:5000/api/admin/users';

    constructor(private http: HttpClient) { }

    getAllUsers() {
        return this.http.get<any[]>(this.api);
    }
}
