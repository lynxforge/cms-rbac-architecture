import { Component } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { AuthService } from '../../../apiservice/auth.service';
import { PermissionService } from '../../../core/permissions/permission.service';
import { PERMISSIONS } from '../../../core/permissions/permissions';

@Component({
  selector: 'app-settings-layout',
  standalone: true,
  imports: [
    MatListModule,
    RouterOutlet
  ],
  templateUrl: './settings-layout.component.html',
  styleUrl: './settings-layout.component.scss'
})
export class SettingsLayoutComponent {

  selectedIndex = 0;
  readonly PERMISSIONS = PERMISSIONS;

  constructor(
    private router: Router,
    private auth: AuthService,
    readonly permissionService: PermissionService
  ) { }

  onTabChange(index: number): void {
    this.selectedIndex = index;
    const routes: Record<number, string> = {
      0: '/settings/profile-settings',
      1: '/settings/roles-settings',
      2: '/settings/notification-settings',
      3: '/settings/password-settings'
    };
    if (routes[index]) {
      this.router.navigate([routes[index]]);
    }
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login'], { replaceUrl: true });
  }
}