import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { ReactiveFormsModule, FormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { UserService, UserApiResponse } from '../../../apiservice/user.service';
import { RoleService } from '../../../apiservice/role.service';
import { PermissionTableComponent } from '../../../shared/permission-table/permission-table.component';
import { RBAC_MODULES, Permission } from '../../../core/permissions/permissions';
import { Role } from '../../../core/permissions/role.model';

type AccessType = 'Default' | 'Custom';

const STATUSES = ['Active', 'Inactive'] as const;

@Component({
  selector: 'app-add-users',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule,
    PermissionTableComponent
  ],
  templateUrl: './add-users.component.html',
  styleUrl: './add-users.component.scss'
})
export class AddUsersComponent implements OnInit {

  readonly modules = RBAC_MODULES;
  readonly statuses = STATUSES;

  isEditMode = false;
  userId: string | null = null;
  existingImageUrl: string | null = null;
  selectedFile: File | null = null;
  previewUrl: string | null = null;

  accessType: AccessType = 'Default';
  selectedPermissions: Permission[] = [];

  rolePresets: Role[] = [];
  availableRoles: Role[] = [];
  selectedPresetId = '';

  userForm!: FormGroup;
  isLoading = false;
  isSaving = false;
  errorMsg = '';
  successMsg = '';

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private roleService: RoleService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.buildForm();
    this.loadPresets();

    this.userId = this.route.snapshot.paramMap.get('id');
    if (this.userId) {
      this.isEditMode = true;
      this.loadUserData(this.userId);
    }
  }

  private buildForm(): void {
    this.userForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      mobileNumber: ['', Validators.required],
      additionalNumber: [''],
      role: ['User', Validators.required],
      status: ['Active', Validators.required],
      password: [''],
      confirmPassword: ['']
    });

    if (!this.isEditMode) {
      this.userForm.get('password')?.addValidators(Validators.required);
      this.userForm.get('confirmPassword')?.addValidators(Validators.required);
    }
  }

  private loadPresets(): void {
    this.roleService.getRoles().subscribe({
      next: roles => {
        const activeRoles = roles.filter(r => r.status === 'Active');

        this.rolePresets = activeRoles;
        this.availableRoles = activeRoles;
      }
    });
  }

  private loadUserData(id: string): void {
    this.isLoading = true;
    this.userService.getUserById(id).subscribe({
      next: (user: UserApiResponse) => {
        this.userForm.patchValue({
          fullName: user.fullName,
          email: user.email,
          mobileNumber: user.mobileNumber,
          additionalNumber: user.additionalNumber || '',
          role: user.role || 'User',
          status: user.status || 'Active'
        });

        this.existingImageUrl = user.profileImage || null;
        this.accessType = user.accessType || 'Default';

        if (this.accessType === 'Custom' && Array.isArray(user.permissions)) {
          this.selectedPermissions = user.permissions as Permission[];
        }

        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
        this.errorMsg = 'Could not load user data.';
      }
    });
  }

  onFileSelect(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files?.length) return;
    const file = input.files[0];
    this.selectedFile = file;

    const reader = new FileReader();
    reader.onload = () => {
      this.previewUrl = reader.result as string;
    };
    reader.readAsDataURL(file);
  }

  setAccessType(type: AccessType): void {
    this.accessType = type;
    if (type === 'Default') {
      this.selectedPermissions = [];
      this.selectedPresetId = '';
    }
  }

  onPermissionsChanged(permissions: Permission[]): void {
    this.selectedPermissions = permissions;
  }

  applyPreset(): void {
    if (!this.selectedPresetId) return;
    const preset = this.rolePresets.find(r => r.id === this.selectedPresetId);
    if (!preset) return;
    this.selectedPermissions = [...preset.permissions];
    this.selectedPresetId = '';
  }

  submitUser(): void {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    const { password, confirmPassword, ...fields } = this.userForm.value;

    if (!this.isEditMode && !password) {
      this.errorMsg = 'Password is required for new users.';
      return;
    }

    if (password && password !== confirmPassword) {
      this.errorMsg = 'Passwords do not match.';
      return;
    }

    if (this.accessType === 'Custom' && !this.selectedPermissions.length) {
      this.errorMsg = 'Select at least one permission for Custom access.';
      return;
    }

    this.errorMsg = '';
    this.isSaving = true;

    const formData = new FormData();
    formData.append('fullName', fields.fullName);
    formData.append('email', fields.email);
    formData.append('mobileNumber', fields.mobileNumber);
    formData.append('additionalNumber', fields.additionalNumber || '');
    formData.append('role', fields.role);
    formData.append('status', fields.status);
    formData.append('accessType', this.accessType);

    const permissionsToSend = this.accessType === 'Custom'
      ? this.selectedPermissions
      : [];
    formData.append('permissions', JSON.stringify(permissionsToSend));

    if (password) {
      formData.append('password', password);
      formData.append('confirmPassword', confirmPassword);
    }

    if (this.selectedFile) {
      formData.append('profileImage', this.selectedFile);
    }

    const request = this.isEditMode && this.userId
      ? this.userService.updateUser(this.userId, formData)
      : this.userService.createUser(formData);

    request.subscribe({
      next: () => {
        this.isSaving = false;
        this.successMsg = this.isEditMode ? 'User updated successfully.' : 'User created successfully.';
        setTimeout(() => this.router.navigate(['/all-users']), 800);
      },
      error: (err: HttpErrorResponse) => {
        this.isSaving = false;
        this.errorMsg = err?.error?.message || 'An error occurred. Please try again.';
      }
    });
  }
}