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
      this.router.navigate(['/settings/profile-settings']);
      break;

    case 1:
      this.router.navigate(['/settings/roles-settings']);
      break;

    case 2:
      this.router.navigate(['/settings/notification-settings']);
      break;

    case 3:
      this.router.navigate(['/settings/password-settings']);
      break;

  }
    
}
 exportData() {
    console.log('Export clicked');
  }

  addUser() {
    console.log('Add new user clicked');
  }
}
