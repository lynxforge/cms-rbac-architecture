import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterOutlet } from '@angular/router';

import { MatListModule } from '@angular/material/list';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-settings-layout',
  standalone: true,
  imports: [ CommonModule,
    FormsModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatListModule,
    RouterOutlet,
  ],
  templateUrl: './settings-layout.component.html',
  styleUrl: './settings-layout.component.scss'
})
export class SettingsLayoutComponent {
  constructor(private router: Router) {}


  activeMenu: string = 'Profile';

  
  setActive(menu: string) {
    this.activeMenu = menu;
  }



selectedIndex: number = 0;

onTabChange(index: number) {
  this.selectedIndex = index;

  switch (index) {
    case 0:
      this.router.navigate(['/sidebar-settings/settings-profile']);
      break;

    case 1:
      this.router.navigate(['/sidebar-settings/setting-company']);
      break;

    case 2:
      this.router.navigate(['/sidebar-settings/working-shift']);
      break;

    case 3:
      this.router.navigate(['/sidebar-settings/leave-type']);
      break;

    case 4:
      this.router.navigate(['/sidebar-settings/payroll-cycle']);
      break;

    case 5:
      this.router.navigate(['/sidebar-settings/kpis']);
      break;

    case 6:
      this.router.navigate(['/sidebar-settings/notification']);
      break;

    case 7:
      this.router.navigate(['/sidebar-settings/password']);
      break;

    case 8:
      this.router.navigate(['/sidebar-settings/policies']);
      break;

    case 9:
      // Add your logout logic here
      // Example: this.authService.logout();
      break;
  }
}

}
