import { Component, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatDialog, MatDialogRef, MatDialogModule } from '@angular/material/dialog';

import { NotificationComponent } from '../notification/notification.component';
import { LayoutService } from '../../layout.service';
import { AuthService } from '../../apiservice/auth.service';
import { AuthUser } from '../../models/auth-user.model';

@Component({
  selector: 'app-nav-bar-ankhub',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatMenuModule, MatDialogModule, RouterModule],
  templateUrl: './nav-bar-ankhub.component.html',
  styleUrl: './nav-bar-ankhub.component.scss'
})
export class NavBarAnkhubComponent implements OnInit {

  sidenavExpanded = false;
  pageTitle = 'Dashboard';
  dropdownOpen = false;

  currentUser: AuthUser | null = null;

  private notificationRef: MatDialogRef<NotificationComponent> | null = null;

  routeTitles: { [key: string]: string } = {
    '/project': 'Project',
    '/team': 'Team',
    '/task-board': 'Task',
    '/calendar-layout': 'Calendar'
  };

  constructor(
    private router: Router,
    private dialog: MatDialog,
    private layoutService: LayoutService,
    private auth: AuthService
  ) {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.pageTitle =
          this.routeTitles[event.urlAfterRedirects] || 'Dashboard';
      });
  }

  ngOnInit(): void {
    this.layoutService.sidenavExpanded$
      .subscribe(expanded => this.sidenavExpanded = expanded);

    this.auth.currentUser$
      .subscribe(user => {
        // console.log('CURRENT USER: ', user);
        this.currentUser = user;
      });
  }

  toggleNotification() {
    if (this.notificationRef) {
      // already open → close
      this.notificationRef.close();
      this.notificationRef = null;
    } else {
      // open dialog
      this.notificationRef = this.dialog.open(NotificationComponent, {
        panelClass: 'notification-dialog',
        backdropClass: 'transparent-backdrop',
        hasBackdrop: true,
        autoFocus: false
      });

      // reset when closed normally
      this.notificationRef.afterClosed().subscribe(() => {
        this.notificationRef = null;
      });

      // optional upgrade: handle backdrop click properly
      this.notificationRef.backdropClick().subscribe(() => {
        this.notificationRef = null;
      });
    }
  }

  toggleDropdown(): void {
    this.dropdownOpen = !this.dropdownOpen;
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: Event): void {
    const target = event.target as HTMLElement;
    if (!target.closest('.profile-btn') && !target.closest('.dropdown-menu')) {
      this.dropdownOpen = false;
    }
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login'], { replaceUrl: true });
  }
}