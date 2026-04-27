import { HttpClient } from '@angular/common/http';
import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  // api = 'http://192.168.1.10:5000/api/admin/auth';
  api = 'http://localhost:5000/api/admin/auth';

  private loggedIn = new BehaviorSubject<boolean>(false);
  isLoggedIn$ = this.loggedIn.asObservable();

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    if (isPlatformBrowser(this.platformId)) {
      const token = localStorage.getItem('token');
      this.loggedIn.next(!!token);
    }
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

  logout() {
    if (isPlatformBrowser(this.platformId)) {
      sessionStorage.clear();
    }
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