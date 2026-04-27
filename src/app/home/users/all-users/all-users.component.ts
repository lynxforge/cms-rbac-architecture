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
}

@Component({
  selector: 'app-all-users',
  standalone: true,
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
