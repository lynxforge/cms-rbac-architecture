import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { AuthService } from '../../apiservice/auth.service';

@Injectable({
    providedIn: 'root'
})
export class PermissionService {

    constructor(private auth: AuthService) { }

    isAdmin(): boolean {
        return (this.auth.getRole()?.toLowerCase() === 'admin');
    }

    has(permission: string): boolean {
        if (this.isAdmin()) return true;
        return this.auth.getPermissions().includes(permission);
    }

    hasAny(permissions: string[]): boolean {
        if (this.isAdmin()) return true;
        const userPermissions = this.auth.getPermissions();
        return permissions.some(p => userPermissions.includes(p));
    }

    hasAll(permissions: string[]): boolean {
        if (this.isAdmin()) return true;
        const userPermissions = this.auth.getPermissions();
        return permissions.every(p => userPermissions.includes(p));
    }

    has$(permission: string): Observable<boolean> {
        return this.auth.currentUser$.pipe(
            map(() => this.has(permission))
        );
    }
}