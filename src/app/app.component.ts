import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router, RouterOutlet, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { AuthService } from './apiservice/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit {

  isLoggedIn = false;
  isAuthPage = false;
  appReady = false;

  constructor(
    private router: Router,
    private auth: AuthService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {

    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => {
        this.appReady = true;
      }, 0);
    }

    this.auth.isLoggedIn$.subscribe(val => {
      this.isLoggedIn = val;
    });

    this.updateState(this.router.url);

    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.updateState(event.urlAfterRedirects);
      });
  }

  ngOnInit(): void {
    this.auth.initializeAuth();
    if (this.auth.isLoggedIn()) {
      this.auth.getMyProfile().subscribe({
        next: (user) => this.auth.setCurrentUser(user),
        error: () => { }
      });
    }
  }

  updateState(url: string): void {
    const authRoutes = ['login', 'sign-up', 'forgot-password', 'reset-password'];

    this.isAuthPage = authRoutes.some(route => url.includes(route));
  }
}