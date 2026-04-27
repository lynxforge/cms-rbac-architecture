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

   searchText = '';

  roles = [
    {
      name: 'Admin',
      userImage: null,
      permissions: 'Full Access: System Management, Users, Settings, and Publishing.',
      status: 'Active'
    },
    {
      name: 'Editor',
      userImage: null,
      permissions: 'Full Access: Content Management and Publishing.',
      status: 'Active'
    },
    {
      name: 'Manager',
      userImage: null,
      permissions: 'Full Access: Management modules, Dashboard, and Reports.',
      status: 'Active'
    },
    {
      name: 'Author',
      userImage: null,
      permissions: 'Limited Access: Add/Edit Posts (Pending Review), Media.',
      status: 'Active'
    },
    {
      name: 'Contributor',
      userImage: null,
      permissions: 'Limited Access: Add/Edit Posts (Pending Review), Media.',
      status: 'Active'
    },
    {
      name: 'User',
      userImage: null,
      permissions: 'Restricted Access: Dashboard viewing only.',
      status: 'Active'
    }
  ];
}

