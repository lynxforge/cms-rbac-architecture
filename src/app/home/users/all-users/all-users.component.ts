import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataTableComponent, Column, Action, ActionEvent } from '../../../shared/data-table/data-table.component';
import { DataPageComponent, Tab, PaginationConfig } from '../../../shared/data-page/data-page.component';
import { Router } from '@angular/router';
import { UserService } from '../../../apiservice/user.service';

export interface User {
  id: string;
  fullName: string;
  email: string;
  mobileNumber: string;
  role: 'Admin' | 'User' | 'Manager' | 'Contributor' | 'Author' | 'Editor';
  status: 'Active' | 'Inactive';
  profileImage: string;
  createdAt: string;
}

@Component({
  selector: 'app-all-users',
  standalone: true,
  imports: [CommonModule, DataPageComponent, DataTableComponent],
  templateUrl: './all-users.component.html',
  styleUrls: ['./all-users.component.scss']
})
export class AllUsersComponent implements OnInit {

  users: User[] = [];
  filteredUsers: User[] = [];
  isLoading = false;
  activeTab = 'all';
  currentPage = 1;
  pageSize = 10;
  totalResults = 0;
  selectedUsers: User[] = [];

  constructor(private userService: UserService, private router: Router) { }

  ngOnInit(): void {
    this.loadUsers();
  }

  columns: Column<User>[] = [

    {
      field: 'fullName',
      header: 'User',
      type: 'avatar',
      avatarField: 'profileImage'
    },

    {
      field: 'email',
      header: 'Email'
    },

    {
      field: 'mobileNumber',
      header: 'Mobile'
    },

    {
      field: 'role',
      header: 'Role'
    },

    {
      field: 'status',
      header: 'Status',
      type: 'status',
      classMap: {
        Active: 'active',
        Inactive: 'inactive'
      }
    }

  ];

  actions: Action[] = [

    {
      iconClass: 'bi bi-pencil-square',
      action: 'edit',
      label: 'Edit User'
    },

    {
      iconClass: 'bi bi-trash',
      action: 'delete',
      label: 'Delete User',
      danger: true
    }

  ];

  tabs: Tab[] = [
    {
      label: 'All Users',
      value: 'all',
      count: 0
    },

    {
      label: 'Admin',
      value: 'Admin',
      count: 0
    },

    {
      label: 'Manager',
      value: 'Manager',
      count: 0
    },

    {
      label: 'Author',
      value: 'Author',
      count: 0
    },

    {
      label: 'Contributor',
      value: 'Contributor',
      count: 0
    },

    {
      label: 'Editor',
      value: 'Editor',
      count: 0
    },

    {
      label: 'User',
      value: 'User',
      count: 0
    }
  ];

  loadUsers(): void {
    this.isLoading = true;
    this.userService.getUsers().subscribe({

      next: (res: any) => {
        const rawUsers = res.users || res;
        this.users = rawUsers.map((user: any) => ({
          id: user._id,
          fullName: user.fullName,
          email: user.email,
          mobileNumber: user.mobileNumber,
          role: user.role,
          status: user.status,
          profileImage: user.profileImage,
          createdAt: user.createdAt
        }));
        this.totalResults = this.users.length;
        this.updateTabs();
        this.applyFilter();
        this.isLoading = false;
      },

      error: (err) => {
        console.error(err);
        this.isLoading = false;
      }

    });
  }

  updateTabs(): void {
    this.tabs = this.tabs.map(tab => {
      if (tab.value === 'all') {
        return {
          ...tab,
          count: this.users.length
        };
      }

      return {
        ...tab,
        count: this.users.filter(u => u.role === tab.value).length
      };
    });
  }

  applyFilter(): void {

    if (this.activeTab === 'all') {
      this.filteredUsers = this.users;
      return;
    }

    this.filteredUsers = this.users.filter(user => user.role === this.activeTab);

  }

  get pagination(): PaginationConfig {

    const totalPages = Math.ceil(this.totalResults / this.pageSize);

    let start = Math.max(1, this.currentPage - 1);

    let end = Math.min(totalPages, start + 2);

    if (end - start < 2) {
      start = Math.max(1, end - 2);
    }

    const pages = [];

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    return {
      showing: this.filteredUsers.length,
      total: this.totalResults,
      pages,
      current: this.currentPage
    };

  }

  handleTabChange(tab: string): void {
    this.activeTab = tab;
    this.currentPage = 1;
    this.applyFilter();
  }

  handlePageChange(page: number): void {
    this.currentPage = page;
  }

  handleAction(event: ActionEvent<User>): void {
    switch (event.action) {
      case 'edit':
        this.router.navigate([
          '/edit-user',
          event.row.id
        ]);
        break;

      case 'delete':
        this.deleteUser(event.row.id);
        break;
    }
  }

  deleteUser(id: string): void {
    const confirmDelete = confirm('Are you sure you want to delete this user?');
    if (!confirmDelete) return;

    this.userService.deleteUser(id)
      .subscribe({
        next: () => {
          this.loadUsers();
        },
        error: (err) => {
          console.error(err);
        }
      });
  }

  handleSelectionChange(selected: User[]): void {
    this.selectedUsers = selected;
  }
}
