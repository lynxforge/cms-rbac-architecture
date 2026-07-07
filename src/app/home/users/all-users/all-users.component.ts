import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
import { DataTableComponent, Column, Action, ActionEvent } from '../../../shared/data-table/data-table.component';
import { DataPageComponent, Tab, PaginationConfig } from '../../../shared/data-page/data-page.component';
import { ConfirmModalComponent } from '../../../shared/confirm-modal/confirm-modal.component';
import { UserService, UserApiResponse, UserListResponse } from '../../../apiservice/user.service';
import { PermissionService } from '../../../core/permissions/permission.service';
import { PERMISSIONS } from '../../../core/permissions/permissions';

export interface User {
  id: string;
  fullName: string;
  email: string;
  mobileNumber: string;
  role: string;
  status: 'Active' | 'Inactive';
  profileImage: string;
  createdAt: string;
}

@Component({
  selector: 'app-all-users',
  standalone: true,
  imports: [CommonModule, DataPageComponent, DataTableComponent, ConfirmModalComponent, RouterModule],
  templateUrl: './all-users.component.html',
  styleUrls: ['./all-users.component.scss']
})
export class AllUsersComponent implements OnInit {

  users: User[] = [];
  filteredUsers: User[] = [];
  isLoading = false;
  loadError = '';
  activeTab = 'all';
  currentPage = 1;
  pageSize = 10;
  totalResults = 0;
  selectedUsers: User[] = [];

  deleteTarget: User | null = null;
  isDeleting = false;

  constructor(
    private userService: UserService,
    private router: Router,
    readonly permissionService: PermissionService
  ) { }

  ngOnInit(): void {
    this.loadUsers();
  }

  readonly columns: Column<User>[] = [
    { field: 'fullName', header: 'User', type: 'avatar', avatarField: 'profileImage' },
    { field: 'email', header: 'Email' },
    { field: 'mobileNumber', header: 'Mobile' },
    { field: 'role', header: 'Role' },
    {
      field: 'status',
      header: 'Status',
      type: 'status',
      classMap: { Active: 'active', Inactive: 'inactive' }
    }
  ];

  readonly actions: Action[] = [
    {
      iconClass: 'bi bi-pencil-square',
      action: 'edit',
      label: 'Edit User',
      permission: PERMISSIONS.USERS_EDIT
    },
    {
      iconClass: 'bi bi-trash',
      action: 'delete',
      label: 'Delete User',
      danger: true,
      permission: PERMISSIONS.USERS_DELETE
    }
  ];

  readonly tabs: Tab[] = [
    { label: 'All Users', value: 'all', count: 0 },
    { label: 'Admin', value: 'Admin', count: 0 },
    { label: 'Manager', value: 'Manager', count: 0 },
    { label: 'Author', value: 'Author', count: 0 },
    { label: 'Contributor', value: 'Contributor', count: 0 },
    { label: 'Editor', value: 'Editor', count: 0 },
    { label: 'User', value: 'User', count: 0 }
  ];

  currentTabs: Tab[] = [...this.tabs];

  loadUsers(): void {
    this.isLoading = true;
    this.loadError = '';

    this.userService.getUsers().subscribe({
      next: (res: UserListResponse | UserApiResponse[]) => {
        const raw: UserApiResponse[] = Array.isArray(res) ? res : res.users;

        this.users = raw.map((u: UserApiResponse) => ({
          id: u._id,
          fullName: u.fullName,
          email: u.email,
          mobileNumber: u.mobileNumber,
          role: u.role,
          status: u.status,
          profileImage: u.profileImage || '',
          createdAt: u.createdAt
        }));
        this.totalResults = this.users.length;
        this.updateTabs();
        this.applyFilter();
        this.isLoading = false;
      },
      error: (err: HttpErrorResponse) => {
        this.isLoading = false;
        this.loadError = err?.error?.message || 'Could not load users. Please try again.';
      }
    });
  }

  updateTabs(): void {
    this.currentTabs = this.tabs.map(tab =>
      tab.value === 'all'
        ? { ...tab, count: this.users.length }
        : { ...tab, count: this.users.filter(u => u.role === tab.value).length }
    );
  }

  applyFilter(): void {
    this.filteredUsers = this.activeTab === 'all'
      ? this.users
      : this.users.filter(u => u.role === this.activeTab);
  }

  get pagination(): PaginationConfig {
    const totalPages = Math.ceil(this.totalResults / this.pageSize);
    let start = Math.max(1, this.currentPage - 1);
    let end = Math.min(totalPages, start + 2);
    if (end - start < 2) start = Math.max(1, end - 2);

    const pages: number[] = [];
    for (let i = start; i <= end; i++) pages.push(i);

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
        this.router.navigate(['/users/edit', event.row.id]);
        break;
      case 'delete':
        this.deleteTarget = event.row;
        break;
    }
  }

  confirmDelete(): void {
    if (!this.deleteTarget) return;
    this.isDeleting = true;
    this.userService.deleteUser(this.deleteTarget.id).subscribe({
      next: () => {
        this.isDeleting = false;
        this.deleteTarget = null;
        this.loadUsers();
      },
      error: () => {
        this.isDeleting = false;
      }
    });
  }

  cancelDelete(): void {
    this.deleteTarget = null;
  }

  handleSelectionChange(selected: User[]): void {
    this.selectedUsers = selected;
  }
}