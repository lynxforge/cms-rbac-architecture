import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { UserService } from '../../../services/users/user.service';

@Component({
  selector: 'app-add-users',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule
  ],
  templateUrl: './add-users.component.html',
  styleUrl: './add-users.component.scss'
})
export class AddUsersComponent implements OnInit {
  Object = Object;
  isEditMode = false;
  userId: string | null = null;
  existingImageUrl: string | null = null;

  fullName = '';
  email = '';
  mobileNumber = '';
  additionalNumber = '';
  role = 'User';
  status = 'Active';
  password = '';
  confirmPassword = '';
  accessType = 'Default';
  permissions: any = {
    dashboard: false,
    posts: false,
    categories: false,
    tags: false,
    media: false,
    comments: false,
    clientInsight: false,
    users: false,
    podcasts: false,
    careers: false,
    faqs: false,
    announcements: false,
    forms: false,
    services: false,
    settings: false
  };

  permissionLabels: any = {
    dashboard: 'Dashboard',
    posts: 'All Posts',
    categories: 'Categories',
    tags: 'Tags',
    media: 'Media Library',
    comments: 'Comments',
    clientInsight: 'Client Insights',
    users: 'User Management',
    podcasts: 'Podcasts',
    careers: 'Careers',
    faqs: 'FAQs',
    announcements: 'Announcements',
    forms: 'Forms',
    services: 'Services',
    settings: 'Settings'
  };

  selectedFile!: File;

  roles = ["Admin", "User", "Manager", "Contributor", "Author", "Editor"];
  statuses = ["Active", "Inactive"];

  constructor(
    private userService: UserService,
    private route: ActivatedRoute,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.userId = this.route.snapshot.paramMap.get('id');
      if (this.userId) {
        this.isEditMode = true;
        this.loadUserData(this.userId);
      }
    }
  }

  loadUserData(id: string) {
    this.userService.getUserById(id).subscribe({
      next: (user: any) => {
        this.fullName = user.fullName;
        this.email = user.email;
        this.mobileNumber = user.mobileNumber;
        this.additionalNumber = user.additionalNumber || '';
        this.role = user.role ? (user.role.charAt(0).toUpperCase() + user.role.slice(1).toLowerCase()) : 'User';
        this.status = user.status;
        this.existingImageUrl = user.profileImage;
        this.accessType = user.accessType || 'Default';
        if (user.permissions) {
          // If permissions is an array of strings
          if (Array.isArray(user.permissions)) {
            user.permissions.forEach((p: string) => {
              if (this.permissions.hasOwnProperty(p)) {
                this.permissions[p] = true;
              }
            });
          } else {
            this.permissions = { ...this.permissions, ...user.permissions };
          }
        }
      },
      error: (err) => console.error('Error loading user data', err)
    });
  }

  onFileSelect(event: any) {
    this.selectedFile = event.target.files[0];
  }

  submitUser() {
    if (!this.isEditMode && (!this.password || !this.confirmPassword)) {
      alert('Password is required for new users');
      return;
    }

    if (this.password && this.password !== this.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    const formData = new FormData();
    formData.append('fullName', this.fullName);
    formData.append('email', this.email);
    formData.append('mobileNumber', this.mobileNumber);
    formData.append('additionalNumber', this.additionalNumber);
    formData.append('role', this.role);
    formData.append('status', this.status);
    formData.append('accessType', this.accessType);
    
    // Convert permissions object to array of active permission names
    const activePermissions = Object.keys(this.permissions).filter(k => this.permissions[k]);
    formData.append('permissions', JSON.stringify(activePermissions));
    
    if (this.password) {
      formData.append('password', this.password);
      formData.append('confirmPassword', this.confirmPassword);
    }

    if (this.selectedFile) {
      formData.append('profileImage', this.selectedFile);
    }

    const request = this.isEditMode && this.userId
      ? this.userService.updateUser(this.userId, formData)
      : this.userService.createUser(formData);

    request.subscribe({
      next: () => {
        alert(this.isEditMode ? 'User updated successfully' : 'User created successfully');
        this.router.navigate(['/all-users']);
      },
      error: (err) => {
        console.error(err);
        alert(err.error?.message || 'Error saving user');
      }
    });
  }
}
