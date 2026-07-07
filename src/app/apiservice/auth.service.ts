import { HttpClient } from '@angular/common/http';
import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';
import { AuthUser } from '../models/auth-user.model';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface SignupPayload {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface ForgotPasswordPayload {
  email: string;
}

export interface ResetPasswordPayload {
  password: string;
  confirmPassword: string;
}

export interface LoginResponse {
  token: string;
  admin: AuthUser;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  // api = 'http://192.168.1.10:5000/api/admin/auth';
  api = 'http://localhost:5000/api/admin/auth';

  private loggedIn = new BehaviorSubject<boolean>(false);
  private currentUserSubject = new BehaviorSubject<AuthUser | null>(null);

  currentUser$ = this.currentUserSubject.asObservable();
  isLoggedIn$ = this.loggedIn.asObservable();

  get token(): string | null {
    return this.getToken();
  }

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) { }

  initializeAuth(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const token = localStorage.getItem('token');
    const user = this.readStoredUser();

    const authenticated = !!token && !!user;

    this.loggedIn.next(authenticated);

    if (authenticated) {
      this.currentUserSubject.next(user);
    } else {
      this.logout();
    }
  }

  setCurrentUser(user: AuthUser): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('user', JSON.stringify(user));
    }
    this.currentUserSubject.next(user);
  }

  setSession(token: string, user: AuthUser): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
    }
    this.currentUserSubject.next(user);
    this.loggedIn.next(true);
  }

  getCurrentUser(): AuthUser | null {
    return this.readStoredUser();
  }

  signup(data: SignupPayload): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.api}/signup`, data);
  }

  login(data: LoginPayload): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.api}/login`, data);
  }

  forgotpassword(data: ForgotPasswordPayload): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.api}/forgot-password`, data);
  }

  resetPassword(token: string, data: ResetPasswordPayload): Observable<{ message: string }> {
    return this.http.put<{ message: string }>(`${this.api}/reset-password/${token}`, data);
  }

  setLoginState(state: boolean): void {
    this.loggedIn.next(state);
  }

  getMyProfile(): Observable<AuthUser> {
    return this.http.get<AuthUser>(`${this.api}/me`);
  }

  logout(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');

      sessionStorage.clear();
    }
    this.currentUserSubject.next(null);
    this.loggedIn.next(false);
  }

  getToken(): string | null {
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem('token');
    }
    return null;
  }

  getRole(): string | null {
    return this.readStoredUser()?.role ?? null;
  }

  getPermissions(): string[] {
    return this.readStoredUser()?.permissions ?? [];
  }

  isLoggedIn(): boolean {
    return this.loggedIn.value;
  }

  hasPermission(permission: string): boolean {
    return this.getPermissions().includes(permission);
  }

  private readStoredUser(): AuthUser | null {
    if (!isPlatformBrowser(this.platformId)) {
      return null;
    }

    const raw = localStorage.getItem('user');
    if (!raw) {
      return null;
    }

    try {
      return JSON.parse(raw) as AuthUser;
    } catch {
      localStorage.removeItem('user');
      return null;
    }
  }
}