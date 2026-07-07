import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { AuthService } from '../../apiservice/auth.service';

interface RoutePermission {
    route: string;
    permission: string;
}

@Injectable({
    providedIn: 'root'
})
export class PermissionService {

    private readonly routePermissions: RoutePermission[] = [
        { route: '/dashboard', permission: 'dashboard.view' },

        { route: '/posts', permission: 'posts.view' },
        { route: '/categories', permission: 'categories.view' },
        { route: '/tags', permission: 'tags.view' },

        { route: '/media', permission: 'media.view' },

        { route: '/podcast', permission: 'podcast.view' },
        { route: '/podcast-category', permission: 'podcast-category.view' },
        { route: '/podcast-tags', permission: 'podcast-tags.view' },

        { route: '/services', permission: 'services.view' },

        { route: '/careers', permission: 'careers.view' },

        { route: '/forms', permission: 'forms.view' },

        { route: '/comments', permission: 'comments.view' },

        { route: '/users', permission: 'users.view' },

        { route: '/announcements', permission: 'announcements.view' },

        { route: '/faqs', permission: 'faqs.view' },

        { route: '/clientinsight', permission: 'clientinsight.view' },

        { route: '/settings', permission: 'settings.view' }
    ];

    constructor(private auth: AuthService) { }

    isAdmin(): boolean {
        return this.auth.getRole()?.trim().toLowerCase() === 'admin';
    }

    has(permission: string): boolean {
        if (this.isAdmin()) return true;
        const permissions = this.auth.getPermissions();
        return permissions.includes(permission);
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

    getLandingRoute(): string {
        if (this.isAdmin()) {
            return '/dashboard';
        }

        for (const item of this.routePermissions) {
            if (this.has(item.permission)) {
                return item.route;
            }
        }

        return '/unauthorized';
    }

    canAccessRoute(route: string): boolean {
        if (this.isAdmin()) {
            return true;
        }

        const routePermission = this.routePermissions.find(item => item.route === route);

        if (!routePermission) {
            return false;
        }

        return this.has(routePermission.permission);
    }

    getAccessibleRoutes(): string[] {
        if (this.isAdmin()) {
            return this.routePermissions.map(item => item.route);
        }

        return this.routePermissions.filter(item => this.has(item.permission)).map(item => item.route);
    }
}