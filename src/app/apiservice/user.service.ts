import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface UserApiResponse {
    _id: string;
    fullName: string;
    email: string;
    mobileNumber: string;
    additionalNumber?: string;
    roleId?: {
        _id: string;
        name: string;
    };
    role: string;
    status: 'Active' | 'Inactive';
    accessType?: 'Default' | 'Custom';
    permissions?: string[];
    profileImage?: string;
    createdAt: string;
    updatedAt: string;
}

export interface UserListResponse {
    users: UserApiResponse[];
    total?: number;
}

@Injectable({
    providedIn: 'root'
})
export class UserService {

    private api = 'http://localhost:5000/api/admin/users';

    constructor(private http: HttpClient) { }

    createUser(data: FormData): Observable<UserApiResponse> {
        return this.http.post<UserApiResponse>(this.api, data);
    }

    getUsers(): Observable<UserListResponse | UserApiResponse[]> {
        return this.http.get<UserListResponse | UserApiResponse[]>(this.api);
    }

    getUserById(id: string): Observable<UserApiResponse> {
        return this.http.get<UserApiResponse>(`${this.api}/${id}`);
    }

    updateUser(id: string, data: FormData): Observable<UserApiResponse> {
        return this.http.put<UserApiResponse>(`${this.api}/${id}`, data);
    }

    deleteUser(id: string): Observable<void> {
        return this.http.delete<void>(`${this.api}/${id}`);
    }

    bulkDeleteUsers(ids: string[]): Observable<void> {
        return this.http.delete<void>(`${this.api}/bulk`, { body: { ids } });
    }
}