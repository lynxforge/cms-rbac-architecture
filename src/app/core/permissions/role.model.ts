import { Permission } from './permissions';

export type RoleStatus = 'Active' | 'Inactive';

export interface RoleUser {
    _id: string;
    fullName: string;
    profileImage: string | null;
}

export interface Role {
    id: string;
    name: string;
    description?: string;
    status: RoleStatus;
    permissions: Permission[];
    createdAt: string;
    updatedAt: string;
    users: RoleUser[];
}

export interface RoleFormValue {
    name: string;
    description?: string;
    status: RoleStatus;
}