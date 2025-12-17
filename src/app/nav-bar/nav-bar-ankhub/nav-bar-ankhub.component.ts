import { Component, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

import { NotificationComponent } from '../notification/notification.component';
import { LayoutService } from '../../layout.service';

@Component({
  selector: 'app-nav-bar-ankhub',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatMenuModule, MatDialogModule],
  templateUrl: './nav-bar-ankhub.component.html',
  styleUrl: './nav-bar-ankhub.component.scss'
})
export class NavBarAnkhubComponent implements OnInit {

  sidenavExpanded = false;
  pageTitle = 'Dashboard';
  dropdownOpen = false;

  routeTitles: { [key: string]: string } = {
    '/project': 'Project',
    '/team': 'Team',
    '/task-board': 'Task',
    '/calendar-layout': 'Calendar'
  };

  constructor(
    private router: Router,
    private dialog: MatDialog,
    private layoutService: LayoutService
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
  }

  openNotifications(): void {
    this.dialog.open(NotificationComponent, {
      width: '400px',
      height: '100vh',
      position: { right: '0', top: '0' }
    });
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
    localStorage.removeItem('authToken');
    this.router.navigate(['/login']);
  }
}
