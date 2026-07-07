import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

import { RBAC_MODULES, Permission } from '../../../core/permissions/permissions';
import { PermissionTableComponent } from '../../../shared/permission-table/permission-table.component';
import { DataPageComponent, Tab, PaginationConfig } from '../../../shared/data-page/data-page.component';
import { DataTableComponent, Column, Action, ActionEvent } from '../../../shared/data-table/data-table.component';
import { ConfirmModalComponent } from '../../../shared/confirm-modal/confirm-modal.component';
import { ViewModalComponent, ViewField } from '../../../shared/view-modal/view-modal.component';
import { RoleService } from '../../../apiservice/role.service';
import { Role, RoleStatus, RoleUser } from '../../../core/permissions/role.model';

interface RoleRow {
  id: string;
  name: string;
  users: RoleUser[];
  permissionsLabel: string;
  status: RoleStatus;
  permissions: Permission[];
}

type StatusFilter = 'all' | RoleStatus;

@Component({
  selector: 'app-roles-settings',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    PermissionTableComponent,
    DataPageComponent,
    DataTableComponent,
    ConfirmModalComponent,
    ViewModalComponent
  ],
  templateUrl: './roles-settings.component.html',
  styleUrl: './roles-settings.component.scss'
})
export class RolesSettingsComponent implements OnInit {

  modules = RBAC_MODULES;
  selectedPermissions: Permission[] = [];

  roleForm: FormGroup;
  editingRoleId: string | null = null;
  showRoleForm = false;
  formError = '';
  isSaving = false;

  roles: Role[] = [];
  allRows: RoleRow[] = [];
  filteredRows: RoleRow[] = [];
  pagedRows: RoleRow[] = [];

  isLoadingRoles = false;
  loadError = '';

  searchOpen = false;
  searchTerm = '';

  activeTab: StatusFilter = 'all';
  tabs: Tab[] = [];

  currentPage = 1;
  pageSize = 8;

  deleteTarget: RoleRow | null = null;
  isDeleting = false;

  selectedIds: string[] = [];
  showBulkDeleteModal = false;
  isBulkDeleting = false;

  showViewModal = false;
  viewTarget: RoleRow | null = null;

  readonly viewFields: ViewField[] = [
    { label: 'Role Name', key: 'name', type: 'text' },
    { label: 'Description', key: 'description', type: 'text' },
    { label: 'Status', key: 'status', type: 'status' },
    { label: 'Permissions', key: 'permissions', type: 'list' }
  ];

  readonly columns: Column<RoleRow>[] = [
    { field: 'name', header: 'Role Name' },
    { field: 'users', header: 'Users', type: 'avatars' },
    { field: 'permissionsLabel', header: 'Permissions' },
    {
      field: 'status',
      header: 'Status',
      type: 'status',
      classMap: { Active: 'active', Inactive: 'inactive' }
    }
  ];

  readonly actions: Action[] = [
    { iconClass: 'bi bi-eye', action: 'view', label: 'View Role' },
    { iconClass: 'bi bi-pencil-square', action: 'edit', label: 'Edit Role' },
    { iconClass: 'bi bi-trash', action: 'delete', label: 'Delete Role', danger: true }
  ];

  constructor(private fb: FormBuilder, private roleService: RoleService) {
    this.roleForm = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      status: ['Active' as RoleStatus, Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadRoles();
  }

  loadRoles(): void {
    this.isLoadingRoles = true;
    this.loadError = '';

    this.roleService.getRoles().subscribe({
      next: (roles) => {
        this.roles = roles;
        this.allRows = roles.map(role => this.toRow(role));
        this.selectedIds = [];
        this.updateTabs();
        this.applyFilters();
        this.isLoadingRoles = false;
      },
      error: (err: HttpErrorResponse) => {
        this.isLoadingRoles = false;
        this.loadError = err?.error?.message || 'Could not load roles. Please try again.';
      }
    });
  }

  updateTabs(): void {
    this.tabs = [
      { label: 'All Roles', value: 'all', count: this.allRows.length },
      { label: 'Active', value: 'Active', count: this.allRows.filter(r => r.status === 'Active').length },
      { label: 'Inactive', value: 'Inactive', count: this.allRows.filter(r => r.status === 'Inactive').length }
    ];
  }

  handleTabChange(tab: string): void {
    this.activeTab = tab as StatusFilter;
    this.currentPage = 1;
    this.applyFilters();
  }

  toggleSearch(): void {
    this.searchOpen = !this.searchOpen;
    if (!this.searchOpen) {
      this.searchTerm = '';
      this.applyFilters();
    }
  }

  onSearchInput(value: string): void {
    this.searchTerm = value;
    this.currentPage = 1;
    this.applyFilters();
  }

  applyFilters(): void {
    let result = this.allRows;

    if (this.activeTab !== 'all') {
      result = result.filter(r => r.status === this.activeTab);
    }

    const term = this.searchTerm.trim().toLowerCase();
    // if (term) {
    //   result = result.filter(r =>
    //     r.name.toLowerCase().includes(term) ||
    //     r.description.toLowerCase().includes(term)
    //   );
    // }

    this.filteredRows = result;
    this.applyPagination();
  }

  applyPagination(): void {
    const start = (this.currentPage - 1) * this.pageSize;
    this.pagedRows = this.filteredRows.slice(start, start + this.pageSize);
  }

  handlePageChange(page: number): void {
    this.currentPage = page;
    this.applyPagination();
  }

  get pagination(): PaginationConfig {
    const totalPages = Math.max(1, Math.ceil(this.filteredRows.length / this.pageSize));
    let start = Math.max(1, this.currentPage - 1);
    let end = Math.min(totalPages, start + 2);
    if (end - start < 2) start = Math.max(1, end - 2);

    const pages: number[] = [];
    for (let i = start; i <= end; i++) pages.push(i);

    return {
      showing: this.pagedRows.length,
      total: this.filteredRows.length,
      pages,
      current: this.currentPage
    };
  }

  onPermissionsChanged(permissions: Permission[]): void {
    this.selectedPermissions = permissions;
    if (this.formError) this.formError = '';
  }

  startCreate(): void {
    this.showRoleForm = true;
    this.editingRoleId = null;
    this.roleForm.reset({ name: '', description: '', status: 'Active' });
    this.selectedPermissions = [];
    this.formError = '';
  }

  startEdit(roleId: string): void {
    this.showRoleForm = true;
    const role = this.roles.find(r => r.id === roleId);
    if (!role) return;

    this.editingRoleId = role.id;
    this.roleForm.setValue({
      name: role.name,
      description: role.description || '',
      status: role.status
    });
    this.selectedPermissions = [...role.permissions];
    this.formError = '';
  }

  cancelEdit(): void {
    this.showRoleForm = false;
    this.startCreate();
    this.showRoleForm = false;
  }

  saveRole(): void {
    if (this.roleForm.invalid) {
      this.roleForm.markAllAsTouched();
      return;
    }

    if (!this.selectedPermissions.length) {
      this.formError = 'Select at least one permission for this role.';
      return;
    }

    this.formError = '';
    this.isSaving = true;

    const payload = { ...this.roleForm.value, permissions: this.selectedPermissions };

    const request = this.editingRoleId
      ? this.roleService.updateRole(this.editingRoleId, payload)
      : this.roleService.createRole(payload);

    request.subscribe({
      next: () => {
        this.isSaving = false;
        this.showRoleForm = false;
        this.startCreate();
        this.loadRoles();
      },
      error: (err: HttpErrorResponse) => {
        this.isSaving = false;
        this.formError = err?.error?.message || 'Could not save this role.';
      }
    });
  }

  handleAction(event: ActionEvent<RoleRow>): void {
    switch (event.action) {
      case 'view':
        this.viewTarget = event.row;
        this.showViewModal = true;
        break;
      case 'edit':
        this.startEdit(event.row.id);
        break;
      case 'delete':
        this.deleteTarget = event.row;
        break;
    }
  }

  handleStatusToggle(row: RoleRow): void {
    const next: RoleStatus = row.status === 'Active' ? 'Inactive' : 'Active';
    this.roleService.updateStatus(row.id, next).subscribe({
      next: () => this.loadRoles()
    });
  }

  confirmDelete(): void {
    if (!this.deleteTarget) return;

    const idToDelete = this.deleteTarget.id;
    this.isDeleting = true;

    this.roleService.deleteRole(idToDelete).subscribe({
      next: () => {
        this.isDeleting = false;
        this.deleteTarget = null;
        if (this.editingRoleId === idToDelete) this.startCreate();
        this.loadRoles();
      },
      error: () => {
        this.isDeleting = false;
      }
    });
  }

  cancelDelete(): void {
    this.deleteTarget = null;
  }

  handleSelectionChange(selected: RoleRow[]): void {
    this.selectedIds = selected.map(r => r.id);
  }

  openBulkDelete(): void {
    if (!this.selectedIds.length) return;
    this.showBulkDeleteModal = true;
  }

  confirmBulkDelete(): void {
    this.isBulkDeleting = true;

    this.roleService.bulkDeleteRoles(this.selectedIds).subscribe({
      next: () => {
        this.isBulkDeleting = false;
        this.showBulkDeleteModal = false;
        if (this.editingRoleId && this.selectedIds.includes(this.editingRoleId)) {
          this.startCreate();
        }
        this.loadRoles();
      },
      error: () => {
        this.isBulkDeleting = false;
      }
    });
  }

  cancelBulkDelete(): void {
    this.showBulkDeleteModal = false;
  }

  private toRow(role: Role): RoleRow {
    const count = role.permissions.length;
    return {
      id: role.id,
      name: role.name,
      users: role.users || [],
      permissionsLabel: `${count}/${this.modules.flatMap(m => m.permissions).length}`,
      status: role.status,
      permissions: role.permissions
    };
  }
}
  