import { inject } from '@angular/core';
import { CanActivateFn, ActivatedRouteSnapshot, Router } from '@angular/router';
import { PermissionService } from '../core/permissions/permission.service';

export const permissionGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {

    const permissionService = inject(PermissionService);
    const router = inject(Router);

    if (route.data?.['adminOnly']) {
        if (permissionService.isAdmin()) return true;
        router.navigate(['/dashboard']);
        return false;
    }

    const permission: string | undefined = route.data?.['permission'];

    if (!permission) return true;

    if (permissionService.has(permission)) return true;

    router.navigate(['/dashboard']);
    return false;
};