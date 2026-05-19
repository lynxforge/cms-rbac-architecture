import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { AuthService } from '../../../apiservice/auth.service';
import { AuthUser } from '../../../models/auth-user.model';

@Component({
  selector: 'app-profile-settings',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './profile-settings.component.html',
  styleUrl: './profile-settings.component.scss'
})
export class ProfileSettingsComponent implements OnInit {

  fullName = '';
  email = '';
  role = '';
  phoneNumber = '';
  additionalNumber = '';
  profileImage = '';

  isLoading = false;

  currentUser: AuthUser | null = null;

  constructor(
    @Inject(PLATFORM_ID)
    private platformId: Object,
    private auth: AuthService
  ) { }

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.auth.currentUser$
        .subscribe(user => {
          if (!user) return;

          this.currentUser = user;
          this.fullName = user.fullName || '';
          this.email = user.email || '';
          this.role = this.role || '';
          this.profileImage = user.profileImage || '';
        });
    }
  }

  saveProfile(): void {
    this.isLoading = true;
    setTimeout(() => {
      this.isLoading = false;
      console.log('Profile saved');
    }, 1000);
  }

  cancel() {
    console.log('Cancelled');
  }
}
