export interface AuthUser {
    id: string;
    name?: string;
    fullName: string;
    email: string;
    role: string;
    permissions: string[];
    profileImage?: string;
}