import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-roles-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './roles-settings.component.html',
  styleUrl: './roles-settings.component.scss'
})
export class RolesSettingsComponent {
  editRole(role: string) {
    console.log('Edit:', role);
  }

  deleteRole(role: string) {
    console.log('Delete:', role);
  }
}
