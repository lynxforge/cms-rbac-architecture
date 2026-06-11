import { HttpClient } from '@angular/common/http';
import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';
import { AuthUser } from '../models/auth-user.model';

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
    if(typeof window === 'undefined') {
      return null;
    }

    return sessionStorage.getItem('token');
  }

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) { }

  initializeAuth(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const token = sessionStorage.getItem('token');
    const admin = sessionStorage.getItem('admin');

    this.loggedIn.next(!!token);

    if (admin) {
      this.currentUserSubject.next(JSON.parse(admin));
    }
  }

  setCurrentUser(user: AuthUser): void {
    sessionStorage.setItem('admin', JSON.stringify(user));
    this.currentUserSubject.next(user);
  }

  getCurrentUser(): AuthUser | null {
    const storedUser = sessionStorage.getItem('admin');
    return storedUser ? JSON.parse(storedUser) : null;
  }

  signup(data: any) {
    return this.http.post(`${this.api}/signup`, data);
  }

  login(data: any) {
    return this.http.post(`${this.api}/login`, data);
  }

  forgotpassword(data: any) {
    return this.http.post(`${this.api}/forgot-password`, data);
  }

  resetPassword(token: string, data: any) {
    return this.http.put(`${this.api}/reset-password/${token}`, data);
  }

  setLoginState(state: boolean) {
    this.loggedIn.next(state);
  }

  getMyProfile(): Observable<AuthUser> {
    return this.http.get<AuthUser>(`${this.api}/me`);
  }

  logout() {
    if (isPlatformBrowser(this.platformId)) {
      sessionStorage.clear();
    }
    this.currentUserSubject.next(null);
    this.loggedIn.next(false);
  }

  getToken(): string | null {
    if (isPlatformBrowser(this.platformId)) {
      return sessionStorage.getItem('token');
    }
    return null;
  }

  getRole(): string | null {
    if (isPlatformBrowser(this.platformId)) {
      return sessionStorage.getItem('role');
    }
    return null;
  }

  getPermissions(): string[] {
    if (isPlatformBrowser(this.platformId)) {
      const p = sessionStorage.getItem('permissions');
      return p ? JSON.parse(p) : [];
    }
    return [];
  }

  isLoggedIn(): boolean {
    if (isPlatformBrowser(this.platformId)) {
      return !!sessionStorage.getItem('token');
    }
    return false;
  }
}