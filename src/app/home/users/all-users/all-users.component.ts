<<<<<<< HEAD
import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataTableComponent, Column, Action, ActionEvent } from '../../../shared/data-table/data-table.component';
import { DataPageComponent, Tab, PaginationConfig } from '../../../shared/data-page/data-page.component';

export interface User {
  id: number;
  name: string;
  avatar: string;
  username: string;
  email: string;
  mobile: string;
  role: string;
  status: 'Active' | 'Inactive';
  tabCategory: string;
=======
import { Component } from '@angular/core';
import { OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { SelectionModel } from '@angular/cdk/collections';
import { Router, RouterModule } from '@angular/router';
import { UserService } from '../../../services/users/user.service';
import { MatTableModule } from '@angular/material/table';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

interface UserData {
  _id?: string;
  fullName: string;
  email: string;
  mobileNumber: string;
  role: string;
  status: string;
  profileImage?: string;
>>>>>>> origin/development
}

@Component({
  selector: 'app-all-users',
  standalone: true,
<<<<<<< HEAD
  imports: [CommonModule, DataPageComponent, DataTableComponent],
  templateUrl: './all-users.component.html',
  styleUrls: ['./all-users.component.scss']
})
export class AllUsersComponent {

  users: User[] = [
    {
      id: 1,
      name: 'Benn Beckman',
      avatar: 'https://i.pravatar.cc/36?img=1',
      username: 'EMP1001',
      email: 'benn@gmail.com',
      mobile: '+91 4567854328',
      role: 'Employee',
      status: 'Active',
      tabCategory: 'all'
    },
    {
      id: 2,
      name: 'Zoro Roronoa',
      avatar: 'https://i.pravatar.cc/36?img=3',
      username: 'EMP1002',
      email: 'zoro@gmail.com',
      mobile: '+91 9999999999',
      role: 'Admin',
      status: 'Inactive',
      tabCategory: 'admin'
    },
    {
      id: 3,
      name: 'Nami Swann',
      avatar: 'https://i.pravatar.cc/36?img=5',
      username: 'EMP1003',
      email: 'nami@gmail.com',
      mobile: '+91 8888888888',
      role: 'Author',
      status: 'Active',
      tabCategory: 'author'
    },
    {
      id: 4,
      name: 'Nico Robin',
      avatar: 'https://i.pravatar.cc/36?img=9',
      username: 'EMP1004',
      email: 'robin@gmail.com',
      mobile: '+91 7777777777',
      role: 'Subscriber',
      status: 'Active',
      tabCategory: 'subscriber'
    },
    {
      id: 5,
      name: 'Sanji Vinsmoke',
      avatar: 'https://i.pravatar.cc/36?img=11',
      username: 'EMP1005',
      email: 'sanji@gmail.com',
      mobile: '+91 6666666666',
      role: 'Employee',
      status: 'Active',
      tabCategory: 'all'
    },
    {
      id: 6,
      name: 'Monkey D. Luffy',
      avatar: 'https://i.pravatar.cc/36?img=13',
      username: 'EMP1006',
      email: 'luffy@gmail.com',
      mobile: '+91 5555555555',
      role: 'Admin',
      status: 'Active',
      tabCategory: 'admin'
    }
  ];

  columns: Column<User>[] = [
    {
      field: 'name',
      header: 'Name',
      type: 'avatar',
      avatarField: 'avatar'
    },
    { field: 'username', header: 'Username' },
    { field: 'email', header: 'Email Id' },
    { field: 'mobile', header: 'Mobile No' },
    { field: 'role', header: 'Role' },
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
      label: 'Edit user',
      danger: false
    },
    {
      iconClass: 'bi bi-trash',
      action: 'delete',
      label: 'Delete user',
      danger: true
    }
  ];

  tabs: Tab[] = [
    { label: 'All Users', value: 'all', count: 34 },
    { label: 'Administrator', value: 'admin', count: 21 },
    { label: 'Author', value: 'author', count: 12 },
    { label: 'Contributor', value: 'contributor', count: 3 },
    { label: 'Subscriber', value: 'subscriber', count: 5 }
  ];

  activeTab = 'all';

  get filteredUsers(): User[] {
    if (this.activeTab === 'all') return this.users;
    return this.users.filter(u => u.tabCategory === this.activeTab);
  }

  currentPage = 1;
  pageSize = 10;
  totalResults = 125;

  get pagination(): PaginationConfig {
    const totalPages = Math.ceil(this.totalResults / this.pageSize);
    let start = Math.max(1, this.currentPage - 1);
    let end = Math.min(totalPages, start + 2);

    // ensure always 3
    if (end - start < 2) {
      start = Math.max(1, end - 2);
    }

    const pages = [];
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    return {
      showing: this.pageSize,
      total: this.totalResults,
      pages,
      current: this.currentPage
    };
  }

  handleTabChange(tab: string): void {
    this.activeTab = tab;
    this.currentPage = 1;
    // Trigger API call here: this.userService.getUsers({ tab, page: 1 })
  }

  handlePageChange(page: number): void {
    this.currentPage = page;
    // Trigger API call here: this.userService.getUsers({ tab: this.activeTab, page })
  }

  handleAction(event: ActionEvent<User>): void {
    switch (event.action) {
      case 'edit':
        console.log('Edit user:', event.row);
        // Open edit modal or navigate to edit route
        break;
      case 'delete':
        console.log('Delete user:', event.row);
        // Show confirm dialog, then call userService.deleteUser(event.row.id)
        break;
    }
  }

  handleSelectionChange(selectedUsers: User[]): void {
    console.log('Selected:', selectedUsers.length, 'users');
    // Enable bulk actions toolbar based on selection
  }
}
=======
  imports: [
    CommonModule,
    RouterModule,
    MatTableModule,
    MatCheckboxModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './all-users.component.html',
  styleUrl: './all-users.component.scss'
})
export class AllUsersComponent implements OnInit {
  allUsers: UserData[] = [];
  dataSource: UserData[] = [];
  selection = new SelectionModel<UserData>(true, []);

  displayedColumns: string[] = [
    'select',
    'name',
    'email',
    'role',
    'status',
    'actions',
  ];

  tabs = [
    { label: 'All Users', count: 0 },
    { label: 'Admin', count: 0 },
    { label: 'User', count: 0 },
    { label: 'Manager', count: 0 },
    { label: 'Contributor', count: 0 },
    { label: 'Author', count: 0 },
    { label: 'Editor', count: 0 }
  ];

  activeTab = 'All Users';

  currentPage = 1;
  totalPages = 1;
  pageNumbers = [1];
  totalResults = 0;
  showingNumber = 0;

  constructor(
    private userService: UserService,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.refreshUsers();
    }
  }

  refreshUsers() {
    this.userService.getUsers().subscribe({
      next: (res: any) => {
        const users = res.users || res;
        this.allUsers = users;
        this.totalResults = this.allUsers.length;
        this.updateTabsCount();
        this.setTab(this.activeTab);
      },
      error: (err) => console.error('Error fetching users', err)
    });
  }

  updateTabsCount() {
    this.tabs[0].count = this.allUsers.length;
    this.tabs[1].count = this.allUsers.filter(u => u.role === 'Admin').length;
    this.tabs[2].count = this.allUsers.filter(u => u.role === 'User').length;
    this.tabs[3].count = this.allUsers.filter(u => u.role === 'Manager').length;
    this.tabs[4].count = this.allUsers.filter(u => u.role === 'Contributor').length;
    this.tabs[5].count = this.allUsers.filter(u => u.role === 'Author').length;
    this.tabs[6].count = this.allUsers.filter(u => u.role === 'Editor').length;
  }

  setTab(tab: string) {
    this.activeTab = tab;
    if (tab === 'All Users') {
      this.dataSource = [...this.allUsers];
    } else {
      this.dataSource = this.allUsers.filter(u => u.role === tab);
    }
    this.showingNumber = this.dataSource.length;
  }

  isAllSelected() {
    return this.selection.selected.length === this.dataSource.length;
  }

  toggleAllRows() {
    this.isAllSelected()
      ? this.selection.clear()
      : this.selection.select(...this.dataSource);
  }

  toggleRow(row: UserData) {
    this.selection.toggle(row);
  }

  editUser(user: UserData) {
    if (user._id) {
      this.router.navigate(['/users/edit', user._id]);
    }
  }

  deleteUser(id: string | undefined) {
    if (!id) return;
    if (confirm('Are you sure you want to delete this user?')) {
      this.userService.deleteUser(id).subscribe({
        next: () => this.refreshUsers(),
        error: (err) => alert('Error deleting user')
      });
    }
  }

  changePage(page: number): void {
    this.currentPage = page;
  }
}
>>>>>>> origin/development
