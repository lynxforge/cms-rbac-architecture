import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { MatSidenav, MatSidenavModule } from '@angular/material/sidenav';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';

import { LayoutService } from '../../layout.service';

@Component({
  selector: 'app-side-navbar',
  standalone: true,
  imports: [
    CommonModule,
    MatSidenavModule,
    MatIconModule,
    MatListModule,
    RouterModule
  ],
  templateUrl: './side-navbar.component.html',
  styleUrl: './side-navbar.component.scss'
})
export class SideNavbarComponent {

  @ViewChild('sideNavbar') sidenav!: MatSidenav;

  sidenavWidth = 5;

  constructor(private layoutService: LayoutService) {}

  increase(): void {
    this.sidenavWidth = 15;
    this.layoutService.setSidenavExpanded(true);
  }

  decrease(): void {
    this.sidenavWidth = 5;
    this.layoutService.setSidenavExpanded(false);
  }

  navItems = [
    { label: 'Dashboard', icon: 'space_dashboard', link: '/project' },
    { label: 'Post', icon: 'article', link: '/team' },
    { label: 'Services', icon: 'layers', link: '/task-board' },
    { label: 'Career', icon: 'work', link: '/calendar-layout' },
    { label: 'Podcast', icon: 'mic', link: '/tele-calling' },
    { label: 'Client Insight', icon: 'insights', link: '/all-users' },
    { label: 'Forms', icon: 'description', link: '/roles-permission' },
    { label: 'Announcement', icon: 'campaign', link: '/designation' },
    { label: 'Comments', icon: 'chat_bubble_outline', link: '/attendance' },
    { label: 'Media', icon: 'image', link: '/leave' },
    { label: 'Users', icon: 'group', link: '/payroll' },
    { label: 'Settings', icon: 'settings', link: '/holiday' },
    { label: 'Logout', icon: 'logout', link: '/performance' },
  ];
}
