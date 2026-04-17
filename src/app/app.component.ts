// import { Component } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
// import { SideNavbarComponent } from './side-nav/side-navbar/side-navbar.component';
// import { NavBarAnkhubComponent } from './nav-bar/nav-bar-ankhub/nav-bar-ankhub.component';

// @Component({
//   selector: 'app-root',
//   standalone: true,
//   imports: [RouterOutlet, SideNavbarComponent, NavBarAnkhubComponent],
//   templateUrl: './app.component.html',
//   styleUrl: './app.component.scss',
// })
// export class AppComponent {
//   title = 'my-angular18-app';
// }

import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router, RouterOutlet, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';

import { AuthService } from './apiservice/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet
  ],
  templateUrl: './app.component.html',
})
export class AppComponent {

  isLoggedIn = false;
  isAuthPage = false;

  constructor(
    private router: Router,
    private auth: AuthService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {

    if (isPlatformBrowser(this.platformId)) {
      this.isLoggedIn = !!sessionStorage.getItem('token');
    }

    this.auth.isLoggedIn$.subscribe(val => {
      this.isLoggedIn = val;
    })

    this.updateState(this.router.url);

    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.updateState(event.urlAfterRedirects);
      });
  }

  updateState(url: string) {
    const authRoutes = ['login', 'sign-up', 'forgot-password', 'reset-password'];

    this.isAuthPage = authRoutes.some(route => url.includes(route));

    // if (isPlatformBrowser(this.platformId)) {
    //   this.isLoggedIn = !!sessionStorage.getItem('token');
    // }
  }
}