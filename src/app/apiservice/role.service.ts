import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Role, RoleFormValue, RoleStatus } from '../core/permissions/role.model';
import { Permission } from '../core/permissions/permissions';

export interface RoleSavePayload extends RoleFormValue {
    permissions: Permission[];
}

interface RoleApiUser {
    _id: string;
    fullName: string;
    profileImage: string | null;
}

interface RoleApiResponse {
    _id: string;
    name: string;
    description?: string;
    users: RoleApiUser[];
    permissions: Permission[];
    status: RoleStatus;
    createdAt: string;
    updatedAt: string;
}

@Injectable({
    providedIn: 'root'
})
export class RoleService {

    private api = 'http://localhost:5000/api/admin/roles';

    constructor(private http: HttpClient) { }

    getRoles(): Observable<Role[]> {
        return this.http.get<RoleApiResponse[]>(this.api).pipe(
            map(roles => roles.map(r => this.toRole(r)))
        );
    }

    getRoleById(id: string): Observable<Role> {
        return this.http.get<RoleApiResponse>(`${this.api}/${id}`).pipe(
            map(r => this.toRole(r))
        );
    }

    createRole(data: RoleSavePayload): Observable<Role> {
        return this.http.post<{ role: RoleApiResponse }>(this.api, data).pipe(
            map(res => this.toRole(res.role))
        );
    }

    updateRole(id: string, data: RoleSavePayload): Observable<Role> {
        return this.http.put<{ role: RoleApiResponse }>(`${this.api}/${id}`, data).pipe(
            map(res => this.toRole(res.role))
        );
    }

    updateStatus(id: string, status: RoleStatus): Observable<Role> {
        return this.http.patch<{ role: RoleApiResponse }>(`${this.api}/${id}/status`, { status }).pipe(
            map(res => this.toRole(res.role))
        );
    }

    deleteRole(id: string): Observable<void> {
        return this.http.delete<void>(`${this.api}/${id}`);
    }

    bulkDeleteRoles(ids: string[]): Observable<void> {
        return this.http.delete<void>(`${this.api}/bulk`, { body: { ids } });
    }

    private toRole(r: RoleApiResponse): Role {
        return {
            id: r._id,
            name: r.name,
            description: r.description || '',
            users: r.users || [],
            permissions: r.permissions,
            status: r.status,
            createdAt: r.createdAt,
            updatedAt: r.updatedAt
        };
    }
}