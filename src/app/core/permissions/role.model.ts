import { Permission } from './permissions';

export type RoleStatus = 'Active' | 'Inactive';

export interface Role {
    id: string;
    name: string;
    description?: string;
    status: RoleStatus;
    permissions: Permission[];
    createdAt: string;
    updatedAt: string;
}

export interface RoleFormValue {
    name: string;
    description?: string;
    status: RoleStatus;
}